import { useState } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Projects from "./components/Projects";
import About from "./components/About";
import Process from "./components/Process";
import Contact from "./components/Contact";

import AuraDemo from "./components/AuraDemo";
import BloomDemo from "./components/BloomDemo";
import NovaDemo from "./components/NovaDemo";
import FitFlowDemo from "./components/FitFlowDemo";
import StayScapeDemo from "./components/StayScapeDemo";

function App() {
  const [page, setPage] = useState("portfolio");

  // =========================
  // AURA DEMO
  // =========================

  if (page === "aura") {
    return (
      <AuraDemo
        onBack={() => {
          setPage("portfolio");

          setTimeout(() => {
            document
              .getElementById("work")
              ?.scrollIntoView({
                behavior: "smooth",
              });
          }, 100);
        }}
      />
    );
  }

  // =========================
  // BLOOM & BREW DEMO
  // =========================

  if (page === "bloom") {
    return (
      <BloomDemo
        onBack={() => {
          setPage("portfolio");

          setTimeout(() => {
            document
              .getElementById("work")
              ?.scrollIntoView({
                behavior: "smooth",
              });
          }, 100);
        }}
      />
    );
  }

  // =========================
  // NOVA SPACE DEMO
  // =========================

  if (page === "nova") {
    return (
      <NovaDemo
        onBack={() => {
          setPage("portfolio");

          setTimeout(() => {
            document
              .getElementById("work")
              ?.scrollIntoView({
                behavior: "smooth",
              });
          }, 100);
        }}
      />
    );
  }

  // =========================
  // FITFLOW DEMO
  // =========================

  if (page === "fitflow") {
    return (
      <FitFlowDemo
        onBack={() => {
          setPage("portfolio");

          setTimeout(() => {
            document
              .getElementById("work")
              ?.scrollIntoView({
                behavior: "smooth",
              });
          }, 100);
        }}
      />
    );
  }

  // =========================
  // STAYSCAPE DEMO
  // =========================

  if (page === "stayscape") {
    return (
      <StayScapeDemo
        onBack={() => {
          setPage("portfolio");

          setTimeout(() => {
            document
              .getElementById("work")
              ?.scrollIntoView({
                behavior: "smooth",
              });
          }, 100);
        }}
      />
    );
  }

  // =========================
  // MAIN SHWARA VWEB WEBSITE
  // =========================

  return (
    <>
      <Navbar />

      <main>
        {/* HOME */}
        <Hero />

        {/* SERVICES */}
        <Services />

        {/* WORK / PROJECTS */}
        <Projects
          onOpenProject={(project) => {
            window.scrollTo(0, 0);

            if (project === "AURA") {
              setPage("aura");
            }

            if (project === "Bloom & Brew") {
              setPage("bloom");
            }

            if (project === "NOVA SPACE") {
              setPage("nova");
            }

            if (project === "FitFlow") {
              setPage("fitflow");
            }

            if (project === "StayScape") {
              setPage("stayscape");
            }
          }}
        />

        {/* ABOUT */}
        <About />

        {/* PROCESS */}
        <Process />

        {/* CONTACT */}
        <Contact />
      </main>
    </>
  );
}

export default App;