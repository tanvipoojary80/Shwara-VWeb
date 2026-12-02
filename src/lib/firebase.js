import { initializeApp, getApps } from "firebase/app";

import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
  orderBy,
  serverTimestamp,
} from "firebase/firestore";

import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  getIdTokenResult,
} from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
  firebaseConfig.authDomain &&
  firebaseConfig.projectId &&
  firebaseConfig.appId
);

let app = null;
let db = null;
let auth = null;

if (isFirebaseConfigured) {
  app = getApps().length
    ? getApps()[0]
    : initializeApp(firebaseConfig);

  db = getFirestore(app);
  auth = getAuth(app);
}

const REVIEWS_COLLECTION = "reviews";
const SUBMISSION_COOLDOWN_MS = 60 * 1000;
const COOLDOWN_STORAGE_KEY = "svw_last_review_submit";

// Fetch approved public reviews
export async function fetchApprovedReviews() {
  if (!isFirebaseConfigured || !db) {
    return { configured: false, reviews: [] };
  }

  const q = query(
    collection(db, REVIEWS_COLLECTION),
    where("status", "==", "approved"),
    orderBy("createdAt", "desc")
  );

  const snapshot = await getDocs(q);

  const reviews = snapshot.docs.map((docSnap) => {
    const data = docSnap.data();

    return {
      id: docSnap.id,
      clientName: data.clientName || "",
      companyName: data.companyName || "",
      service: data.service || "",
      rating: Number(data.rating) || 0,
      review: data.review || "",
      createdAt: data.createdAt?.toDate
        ? data.createdAt.toDate()
        : null,
      status: data.status,
    };
  });

  return { configured: true, reviews };
}

// Submit a new client review
export async function submitClientReview({
  clientName,
  companyName,
  service,
  rating,
  review,
  honeypot,
}) {
  if (honeypot) {
    throw new Error("Submission rejected.");
  }

  if (!isFirebaseConfigured || !db) {
    throw new Error("Firebase is not configured.");
  }

  const lastSubmit = Number(
    localStorage.getItem(COOLDOWN_STORAGE_KEY) || 0
  );

  if (
    lastSubmit &&
    Date.now() - lastSubmit < SUBMISSION_COOLDOWN_MS
  ) {
    throw new Error(
      "Please wait a minute before submitting another review."
    );
  }

  const trimmedName = String(clientName || "").trim();
  const trimmedCompany = String(companyName || "").trim();
  const trimmedReview = String(review || "").trim();
  const numericRating = Number(rating);

  if (trimmedName.length < 2 || trimmedName.length > 80) {
    throw new Error("Please enter your name (2–80 characters).");
  }

  if (trimmedCompany.length > 100) {
    throw new Error("Company name is too long.");
  }

  if (!service) {
    throw new Error("Please select the service availed.");
  }

  if (
    !Number.isInteger(numericRating) ||
    numericRating < 1 ||
    numericRating > 5
  ) {
    throw new Error("Please select a rating from 1 to 5.");
  }

  if (
    trimmedReview.length < 10 ||
    trimmedReview.length > 1200
  ) {
    throw new Error(
      "Please write a review between 10 and 1200 characters."
    );
  }

  const docRef = await addDoc(
    collection(db, REVIEWS_COLLECTION),
    {
      clientName: trimmedName,
      companyName: trimmedCompany,
      service,
      rating: numericRating,
      review: trimmedReview,
      createdAt: serverTimestamp(),
      status: "pending",
    }
  );

  localStorage.setItem(
    COOLDOWN_STORAGE_KEY,
    String(Date.now())
  );

  return docRef.id;
}

// Monitor administrator authentication
export function subscribeAdminAuth(callback) {
  if (!isFirebaseConfigured || !auth) {
    callback({
      user: null,
      isAdmin: false,
      configured: false,
    });

    return () => { };
  }

  return onAuthStateChanged(auth, async (user) => {
    if (!user) {
      callback({
        user: null,
        isAdmin: false,
        configured: true,
      });

      return;
    }

    try {
      const tokenResult = await getIdTokenResult(user, true);

      if (auth.currentUser?.uid !== user.uid) return;

      callback({
        user,
        isAdmin: tokenResult.claims?.admin === true,
        configured: true,
      });
    } catch {
      if (auth.currentUser?.uid !== user.uid) return;

      callback({
        user,
        isAdmin: false,
        configured: true,
      });
    }
  });
}

// Google administrator login
export async function signInAdmin() {
  if (!isFirebaseConfigured || !auth) {
    throw new Error(
      "Firebase Authentication is not configured."
    );
  }

  const provider = new GoogleAuthProvider();

  provider.setCustomParameters({
    prompt: "select_account",
  });

  const credential = await signInWithPopup(auth, provider);

  const tokenResult = await getIdTokenResult(
    credential.user,
    true
  );

  if (tokenResult.claims?.admin !== true) {
    await signOut(auth);

    throw new Error(
      "This Google account does not have administrator privileges."
    );
  }

  return credential.user;
}

// Alternative Google login function name
export const signInAdminWithGoogle = signInAdmin;

// Administrator logout
export async function signOutAdmin() {
  if (!auth) return;

  await signOut(auth);
}

// Fetch all reviews for administrator
export async function fetchAllReviewsForAdmin() {
  if (!isFirebaseConfigured || !db) {
    return [];
  }

  const q = query(
    collection(db, REVIEWS_COLLECTION),
    orderBy("createdAt", "desc")
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((docSnap) => {
    const data = docSnap.data();

    return {
      id: docSnap.id,
      clientName: data.clientName || "",
      companyName: data.companyName || "",
      service: data.service || "",
      rating: Number(data.rating) || 0,
      review: data.review || "",
      createdAt: data.createdAt?.toDate
        ? data.createdAt.toDate()
        : null,
      status: data.status || "pending",
    };
  });
}

// Approve or reject a review
export async function updateReviewStatus(reviewId, status) {
  if (!isFirebaseConfigured || !db) {
    throw new Error("Firebase is not configured.");
  }

  if (!["pending", "approved", "rejected"].includes(status)) {
    throw new Error("Invalid review status.");
  }

  await updateDoc(
    doc(db, REVIEWS_COLLECTION, reviewId),
    { status }
  );
}

// Delete a review
export async function deleteReviewById(reviewId) {
  if (!isFirebaseConfigured || !db) {
    throw new Error("Firebase is not configured.");
  }

  await deleteDoc(
    doc(db, REVIEWS_COLLECTION, reviewId)
  );
}