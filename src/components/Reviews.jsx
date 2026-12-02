import { useCallback, useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  AlertCircle,
  Check,
  ChevronLeft,
  ChevronRight,
  Lock,
  LogOut,
  ShieldCheck,
  Star,
  Trash2,
  X,
} from "lucide-react";
import { SERVICES_DATA } from "../data/portfolioData";
import {
  deleteReviewById,
  fetchAllReviewsForAdmin,
  fetchApprovedReviews,
  isFirebaseConfigured,
  signInAdmin,
  signOutAdmin,
  submitClientReview,
  subscribeAdminAuth,
  updateReviewStatus,
} from "../lib/firebase";

function StarDisplay({ rating, size = 16 }) {
  return (
    <div className="svw-stars-row" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((value) => (
        <Star
          key={value}
          size={size}
          className={value <= rating ? "svw-star-filled" : "svw-star-empty"}
          fill={value <= rating ? "currentColor" : "none"}
        />
      ))}
    </div>
  );
}

function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [loadingReviews, setLoadingReviews] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [carouselIndex, setCarouselIndex] = useState(0);

  // Submission form state
  const [clientName, setClientName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [service, setService] = useState("");
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState({ type: "", text: "" });

  // Admin moderation state
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [authState, setAuthState] = useState({
    user: null,
    isAdmin: false,
    configured: isFirebaseConfigured,
  });
  const [adminAuthError, setAdminAuthError] = useState("");
  const [adminBusy, setAdminBusy] = useState(false);
  const [adminReviews, setAdminReviews] = useState([]);
  const [adminFilter, setAdminFilter] = useState("pending");

  const refreshApproved = useCallback(async () => {
    try {
      const result = await fetchApprovedReviews();
      setReviews(result.reviews);
      setLoadError("");
    } catch (err) {
      console.error("Error loading approved reviews:", err);
      setLoadError("Unable to load reviews at the moment.");
    } finally {
      setLoadingReviews(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetchApprovedReviews()
      .then((result) => {
        if (!active) return;
        setReviews(result.reviews);
        setLoadError("");
      })
      .catch((err) => {
        if (!active) return;
        console.error("Error loading approved reviews:", err);
        setLoadError("Unable to load reviews at the moment.");
      })
      .finally(() => {
        if (active) setLoadingReviews(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const unsubscribe = subscribeAdminAuth((nextAuth) => {
      setAuthState(nextAuth);
    });
    return () => unsubscribe();
  }, []);

  const refreshAdminReviews = useCallback(async () => {
    if (!authState.isAdmin) return;
    setAdminBusy(true);
    try {
      const list = await fetchAllReviewsForAdmin();
      setAdminReviews(list);
    } catch (err) {
      console.error("Failed to fetch admin reviews:", err);
      setAdminAuthError(
        "Unable to load reviews. Verify Firestore rules & admin claim."
      );
    } finally {
      setAdminBusy(false);
    }
  }, [authState.isAdmin]);

  useEffect(() => {
    if (!adminModalOpen || !authState.isAdmin) return;
    let active = true;
    fetchAllReviewsForAdmin()
      .then((list) => {
        if (active) setAdminReviews(list);
      })
      .catch((err) => {
        if (!active) return;
        console.error("Failed to fetch admin reviews:", err);
        setAdminAuthError(
          "Unable to load reviews. Verify Firestore rules & admin claim."
        );
      });
    return () => {
      active = false;
    };
  }, [adminModalOpen, authState.isAdmin]);

  const approvedStats = useMemo(() => {
    if (!reviews.length) {
      return { count: 0, average: null };
    }
    const sum = reviews.reduce((acc, item) => acc + item.rating, 0);
    return {
      count: reviews.length,
      average: (sum / reviews.length).toFixed(1),
    };
  }, [reviews]);

  async function handleReviewSubmit(event) {
    event.preventDefault();
    setSubmitMessage({ type: "", text: "" });

    if (!clientName.trim() || clientName.trim().length < 2) {
      setSubmitMessage({
        type: "error",
        text: "Please enter your name (at least 2 characters).",
      });
      return;
    }
    if (!service) {
      setSubmitMessage({
        type: "error",
        text: "Please select the service you availed.",
      });
      return;
    }
    if (rating < 1 || rating > 5) {
      setSubmitMessage({
        type: "error",
        text: "Please choose a rating from 1 to 5 stars.",
      });
      return;
    }
    if (!reviewText.trim() || reviewText.trim().length < 10) {
      setSubmitMessage({
        type: "error",
        text: "Please write at least 10 characters in your review.",
      });
      return;
    }

    setSubmitting(true);
    try {
      await submitClientReview({
        clientName,
        companyName,
        service,
        rating,
        review: reviewText,
        honeypot,
      });

      setSubmitMessage({
        type: "success",
        text: "Thank you for sharing your review! It has been submitted for approval and will appear publicly once verified.",
      });
      setClientName("");
      setCompanyName("");
      setService("");
      setRating(0);
      setReviewText("");
    } catch (err) {
      setSubmitMessage({
        type: "error",
        text: err.message || "Unable to submit review right now. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  async function handleAdminLogin(event) {
    event.preventDefault();
    setAdminAuthError("");
    setAdminBusy(true);
    try {
      await signInAdmin();
    } catch (err) {
      setAdminAuthError(
        err.message || "Google sign-in failed. Check your administrator permissions."
      );
    } finally {
      setAdminBusy(false);
    }
  }

  async function handleModerate(reviewId, status) {
    setAdminBusy(true);
    try {
      await updateReviewStatus(reviewId, status);
      await Promise.all([refreshAdminReviews(), refreshApproved()]);
    } catch (err) {
      setAdminAuthError(err.message || "Unable to update review status.");
    } finally {
      setAdminBusy(false);
    }
  }

  async function handleDelete(reviewId) {
    if (!window.confirm("Permanently delete this review?")) return;
    setAdminBusy(true);
    try {
      await deleteReviewById(reviewId);
      await Promise.all([refreshAdminReviews(), refreshApproved()]);
    } catch (err) {
      setAdminAuthError(err.message || "Unable to delete review.");
    } finally {
      setAdminBusy(false);
    }
  }

  const filteredAdminReviews = adminReviews.filter(
    (item) => item.status === adminFilter
  );

  const visibleReviews = reviews.slice(carouselIndex, carouselIndex + 3);
  const canSlidePrev = carouselIndex > 0;
  const canSlideNext = carouselIndex + 3 < reviews.length;

  return (
    <section className="svw-reviews" id="reviews">
      <div className="svw-container">
        {/* Heading + Genuine Rating Summary */}
        <motion.div
          className="svw-reviews-top"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
        >
          <div className="svw-section-header svw-section-header--light">
            <span className="svw-eyebrow svw-eyebrow--burgundy">
              CLIENT REVIEWS
            </span>
            <h2>
              Verified words from
              <br />
              <em>clients we&apos;ve built with.</em>
            </h2>
          </div>

          <div className="svw-reviews-summary-card">
            {approvedStats.count > 0 ? (
              <>
                <div className="svw-rating-number">
                  <strong>{approvedStats.average}</strong>
                  <span>/ 5.0</span>
                </div>
                <StarDisplay rating={Math.round(Number(approvedStats.average))} size={18} />
                <p>
                  Based on {approvedStats.count} approved client{" "}
                  {approvedStats.count === 1 ? "review" : "reviews"}
                </p>
              </>
            ) : (
              <div className="svw-rating-empty">
                <Star size={20} className="svw-star-filled" />
                <div>
                  <strong>No published reviews yet</strong>
                  <span>Honest ratings appear once approved</span>
                </div>
              </div>
            )}

            <button
              type="button"
              className="svw-admin-trigger"
              onClick={() => setAdminModalOpen(true)}
            >
              <Lock size={13} />
              Admin Moderation
            </button>
          </div>
        </motion.div>

        <div className="svw-reviews-layout">
          {/* Left: Approved Reviews Showcase or Genuine Empty State */}
          <div className="svw-reviews-feed">
            {loadingReviews ? (
              <div className="svw-reviews-empty-state">
                <p>Loading client reviews…</p>
              </div>
            ) : loadError ? (
              <div className="svw-reviews-empty-state">
                <AlertCircle size={22} />
                <p>{loadError}</p>
              </div>
            ) : reviews.length === 0 ? (
              <div className="svw-reviews-empty-state">
                <span className="svw-empty-badge">GENUINE CLIENT FEEDBACK</span>
                <h3>Be the first to share your experience with Shwara VWeb.</h3>
                <p>
                  Every published review is verified and approved before
                  appearing here. Have you worked with us on a website or
                  application? Share your honest thoughts using the form.
                </p>
              </div>
            ) : (
              <>
                <div className="svw-reviews-cards">
                  {visibleReviews.map((item) => (
                    <motion.article
                      key={item.id}
                      className="svw-review-card"
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35 }}
                    >
                      <div className="svw-review-card-top">
                        <StarDisplay rating={item.rating} size={16} />
                        <span className="svw-review-service">{item.service}</span>
                      </div>

                      <blockquote className="svw-review-quote">
                        “{item.review}”
                      </blockquote>

                      <div className="svw-review-author">
                        <div>
                          <strong>{item.clientName}</strong>
                          {item.companyName && <small>{item.companyName}</small>}
                        </div>
                        {item.createdAt && (
                          <time dateTime={item.createdAt.toISOString()}>
                            {item.createdAt.toLocaleDateString("en-IN", {
                              month: "short",
                              year: "numeric",
                            })}
                          </time>
                        )}
                      </div>
                    </motion.article>
                  ))}
                </div>

                {reviews.length > 3 && (
                  <div className="svw-reviews-pagination">
                    <button
                      type="button"
                      disabled={!canSlidePrev}
                      onClick={() => setCarouselIndex((i) => Math.max(0, i - 1))}
                      aria-label="Previous reviews"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <span>
                      Showing {carouselIndex + 1}–
                      {Math.min(carouselIndex + 3, reviews.length)} of{" "}
                      {reviews.length}
                    </span>
                    <button
                      type="button"
                      disabled={!canSlideNext}
                      onClick={() =>
                        setCarouselIndex((i) =>
                          Math.min(reviews.length - 3, i + 1)
                        )
                      }
                      aria-label="Next reviews"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Right: Submit a Review Form */}
          <div className="svw-review-form-card">
            <div className="svw-review-form-head">
              <span>SHARE YOUR EXPERIENCE</span>
              <h3>Write a Review</h3>
            </div>

            {!isFirebaseConfigured && (
              <div className="svw-backend-notice" role="status">
                <AlertCircle size={16} />
                <p>
                  Firebase backend configuration is pending. Add your{" "}
                  <code>VITE_FIREBASE_*</code> keys to enable live review
                  submissions and approval.
                </p>
              </div>
            )}

            <form onSubmit={handleReviewSubmit} noValidate>
              {/* Honeypot anti-spam trap */}
              <input
                type="text"
                name="website_url"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                className="svw-honeypot"
                aria-hidden="true"
              />

              <div className="svw-field-group">
                <label htmlFor="review-name">CLIENT NAME *</label>
                <input
                  id="review-name"
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Your full name"
                  maxLength={80}
                  required
                />
              </div>

              <div className="svw-field-row">
                <div className="svw-field-group">
                  <label htmlFor="review-company">BUSINESS / COMPANY</label>
                  <input
                    id="review-company"
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Optional"
                    maxLength={100}
                  />
                </div>

                <div className="svw-field-group">
                  <label htmlFor="review-service">SERVICE AVAILED *</label>
                  <select
                    id="review-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    required
                  >
                    <option value="" disabled>
                      Select service
                    </option>
                    {SERVICES_DATA.map((item) => (
                      <option key={item.id} value={item.title}>
                        {item.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="svw-field-group">
                <span className="svw-field-label">YOUR RATING *</span>
                <div
                  className="svw-star-picker"
                  role="radiogroup"
                  aria-label="Star rating"
                >
                  {[1, 2, 3, 4, 5].map((value) => {
                    const active = value <= (hoverRating || rating);
                    return (
                      <button
                        key={value}
                        type="button"
                        role="radio"
                        aria-checked={rating === value}
                        aria-label={`${value} star${value > 1 ? "s" : ""}`}
                        className={`svw-star-btn ${active ? "is-active" : ""}`}
                        onMouseEnter={() => setHoverRating(value)}
                        onMouseLeave={() => setHoverRating(0)}
                        onClick={() => setRating(value)}
                      >
                        <Star
                          size={24}
                          fill={active ? "currentColor" : "none"}
                        />
                      </button>
                    );
                  })}
                  <span className="svw-rating-caption">
                    {rating > 0 ? `${rating} / 5` : "Select stars"}
                  </span>
                </div>
              </div>

              <div className="svw-field-group">
                <label htmlFor="review-text">YOUR REVIEW *</label>
                <textarea
                  id="review-text"
                  rows={4}
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder="Share how your experience was working with Shwara VWeb..."
                  maxLength={1200}
                  required
                />
              </div>

              {submitMessage.text && (
                <div
                  className={`svw-form-alert svw-form-alert--${submitMessage.type}`}
                  role="status"
                >
                  {submitMessage.type === "success" ? (
                    <Check size={17} />
                  ) : (
                    <AlertCircle size={17} />
                  )}
                  <p>{submitMessage.text}</p>
                </div>
              )}

              <button
                type="submit"
                className="svw-review-submit"
                disabled={submitting}
              >
                {submitting ? "Submitting Review..." : "Submit Review"}
              </button>

              <small className="svw-review-footnote">
                Submitted reviews are held in pending status until approved by
                the studio administrator.
              </small>
            </form>
          </div>
        </div>
      </div>

      {/* Secure Admin Moderation Modal */}
      <AnimatePresence>
        {adminModalOpen && (
          <motion.div
            className="svw-admin-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="svw-admin-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="admin-modal-title"
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
            >
              <div className="svw-admin-head">
                <div>
                  <span className="svw-eyebrow svw-eyebrow--gold">
                    PROTECTED STUDIO ACCESS
                  </span>
                  <h3 id="admin-modal-title">Review Moderation Console</h3>
                </div>
                <button
                  type="button"
                  className="svw-admin-close"
                  onClick={() => setAdminModalOpen(false)}
                  aria-label="Close moderation console"
                >
                  <X size={20} />
                </button>
              </div>

              {!isFirebaseConfigured ? (
                <div className="svw-admin-unconfigured">
                  <ShieldCheck size={28} />
                  <h4>Firebase Not Configured</h4>
                  <p>
                    To enable secure admin review approval, configure Firebase
                    Firestore, Firebase Authentication, deploy{" "}
                    <code>firestore.rules</code>, and set the{" "}
                    <code>admin: true</code> custom claim on your administrator
                    account.
                  </p>
                </div>
              ) : !authState.isAdmin ? (
                <form className="svw-admin-login" onSubmit={handleAdminLogin}>
                  <p className="svw-admin-hint">
                    Sign in with your authorized Google account.
                    Server-enforced Firestore rules verify your{" "}
                    <code>admin: true</code> token claim.
                  </p>

                  {adminAuthError && (
                    <div className="svw-form-alert svw-form-alert--error">
                      <AlertCircle size={16} />
                      <p>{adminAuthError}</p>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="svw-btn-primary"
                    disabled={adminBusy}
                  >
                    {adminBusy ? "Verifying..." : "Continue with Google"}
                  </button>
                </form>
              ) : (
                <div className="svw-admin-panel">
                  <div className="svw-admin-bar">
                    <div className="svw-admin-tabs">
                      {["pending", "approved", "rejected"].map((statusKey) => (
                        <button
                          key={statusKey}
                          type="button"
                          className={adminFilter === statusKey ? "is-active" : ""}
                          onClick={() => setAdminFilter(statusKey)}
                        >
                          {statusKey.charAt(0).toUpperCase() + statusKey.slice(1)} (
                          {adminReviews.filter((r) => r.status === statusKey).length})
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      className="svw-admin-signout"
                      onClick={async () => {
                        try {
                          await signOutAdmin();
                          setAdminReviews([]);
                          setAdminAuthError("");
                        } catch (err) {
                          setAdminAuthError(err.message || "Unable to sign out.");
                        }
                      }}
                    >
                      <LogOut size={15} />
                      Sign Out
                    </button>
                  </div>

                  {adminAuthError && (
                    <div className="svw-form-alert svw-form-alert--error">
                      <AlertCircle size={16} />
                      <p>{adminAuthError}</p>
                    </div>
                  )}

                  <div className="svw-admin-list">
                    {filteredAdminReviews.length === 0 ? (
                      <p className="svw-admin-empty">
                        No {adminFilter} reviews.
                      </p>
                    ) : (
                      filteredAdminReviews.map((item) => (
                        <div key={item.id} className="svw-admin-item">
                          <div className="svw-admin-item-meta">
                            <strong>{item.clientName}</strong>
                            {item.companyName && <span> · {item.companyName}</span>}
                            <small>
                              {" "}
                              — {item.service} · {item.rating}/5★
                            </small>
                          </div>
                          <p>{item.review}</p>
                          <div className="svw-admin-actions">
                            {item.status !== "approved" && (
                              <button
                                type="button"
                                className="is-approve"
                                disabled={adminBusy}
                                onClick={() => handleModerate(item.id, "approved")}
                              >
                                <Check size={14} /> Approve
                              </button>
                            )}
                            {item.status !== "rejected" && (
                              <button
                                type="button"
                                className="is-reject"
                                disabled={adminBusy}
                                onClick={() => handleModerate(item.id, "rejected")}
                              >
                                <X size={14} /> Reject
                              </button>
                            )}
                            <button
                              type="button"
                              className="is-delete"
                              disabled={adminBusy}
                              onClick={() => handleDelete(item.id)}
                            >
                              <Trash2 size={14} /> Delete
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default Reviews;
