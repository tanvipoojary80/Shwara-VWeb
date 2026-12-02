import { Suspense, lazy, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import "./styles/portfolio.css";

import CustomCursor from "./components/CustomCursor";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Projects from "./components/Projects";
import About from "./components/About";
import Process from "./components/Process";
import Reviews from "./components/Reviews";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const AuraDemo = lazy(() => import("./components/AuraDemo"));
const BloomDemo = lazy(() => import("./components/BloomDemo"));
const NovaDemo = lazy(() => import("./components/NovaDemo"));
const FitFlowDemo = lazy(() => import("./components/FitFlowDemo"));
const StayScapeDemo = lazy(() => import("./components/StayScapeDemo"));

function DemoLoaderFallback() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        background: "#390B20",
        color: "#FFF0DF",
        fontFamily: "var(--font-display)",
        letterSpacing: "0.14em",
        fontSize: "13px",
      }}
    >
      LOADING CONCEPT DEMO…
    </div>
  );
}

function App() {
  const [page, setPage] = useState("portfolio");
  const [enquiryPrefill, setEnquiryPrefill] = useState({
    service: "",
    notes: "",
    version: 0,
  });

  function returnToPortfolio() {
    setPage("portfolio");
    setTimeout(() => {
      document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  }

  function handleOpenProject(project) {
    window.scrollTo(0, 0);
    if (project === "AURA") setPage("aura");
    if (project === "Bloom & Brew") setPage("bloom");
    if (project === "NOVA SPACE") setPage("nova");
    if (project === "FitFlow") setPage("fitflow");
    if (project === "StayScape") setPage("stayscape");
  }

  return (
    <AnimatePresence mode="wait">
      {page !== "portfolio" ? (
        <Suspense key={page} fallback={<DemoLoaderFallback />}>
          {page === "aura" && <AuraDemo onBack={returnToPortfolio} />}
          {page === "bloom" && <BloomDemo onBack={returnToPortfolio} />}
          {page === "nova" && <NovaDemo onBack={returnToPortfolio} />}
          {page === "fitflow" && <FitFlowDemo onBack={returnToPortfolio} />}
          {page === "stayscape" && (
            <StayScapeDemo onBack={returnToPortfolio} />
          )}
        </Suspense>
      ) : (
        <motion.div
          key="portfolio"
          className="svw-portfolio"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <CustomCursor />
          <Navbar />

          <main>
            <Hero />

            <Services
              onSelectServiceEnquiry={(serviceTitle) =>
                setEnquiryPrefill((prev) => ({
                  service: serviceTitle,
                  notes: "",
                  version: prev.version + 1,
                }))
              }
            />

            <Projects
              onOpenProject={handleOpenProject}
              onRequestSimilar={(serviceTitle, notes) =>
                setEnquiryPrefill((prev) => ({
                  service: serviceTitle,
                  notes,
                  version: prev.version + 1,
                }))
              }
            />

            <About />

            <Process />

            <Reviews />

            <Contact
              key={enquiryPrefill.version}
              prefillService={enquiryPrefill.service}
              prefillNotes={enquiryPrefill.notes}
            />
          </main>

          <Footer />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default App;
