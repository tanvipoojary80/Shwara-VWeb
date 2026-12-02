import { Suspense, lazy, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowUpRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Laptop,
  Smartphone,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import { PROJECTS_DATA } from "../data/portfolioData";
import MagneticButton from "./MagneticButton";

const ProjectDeviceShowcase = lazy(() =>
  import("./three/ProjectDeviceShowcase")
);

function Projects({ onOpenProject, onRequestSimilar }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [viewMode, setViewMode] = useState("desktop");
  const [featuresOpen, setFeaturesOpen] = useState(false);
  const [speakingId, setSpeakingId] = useState(null);

  const activeProject = PROJECTS_DATA[activeIdx];

  function selectProject(index) {
    setActiveIdx(index);
    setFeaturesOpen(false);
  }

  function handlePrev() {
    selectProject(activeIdx === 0 ? PROJECTS_DATA.length - 1 : activeIdx - 1);
  }

  function handleNext() {
    selectProject(activeIdx === PROJECTS_DATA.length - 1 ? 0 : activeIdx + 1);
  }

  function toggleSpeakProject(project) {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;

    if (speakingId === project.id) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
      return;
    }

    window.speechSynthesis.cancel();
    const text = `${project.title}. ${project.subtitle}. ${project.description} This is a self-initiated concept project created to demonstrate the design and development capabilities of Shwara VWeb.`;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.95;
    utterance.pitch = 1;
    utterance.onend = () => setSpeakingId(null);
    utterance.onerror = () => setSpeakingId(null);
    setSpeakingId(project.id);
    window.speechSynthesis.speak(utterance);
  }

  function handleWantSimilar(project) {
    onRequestSimilar?.(
      project.key === "AURA"
        ? "E-commerce Development"
        : "Website Development",
      `Interested in a custom website inspired by the ${project.title} (${project.category}) concept.`
    );
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section className="svw-projects" id="work">
      <div className="svw-container">
        <motion.div
          className="svw-section-header svw-section-header--dark"
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
        >
          <span className="svw-eyebrow svw-eyebrow--gold">SELECTED CONCEPT WORK</span>
          <div className="svw-header-split">
            <h2>
              Different industries.
              <br />
              <em>Different experiences.</em>
            </h2>
            <p>
              Self-initiated concept projects created to demonstrate how Shwara
              VWeb approaches different businesses, audiences and interactive
              digital experiences.
            </p>
          </div>
        </motion.div>

        {/* Horizontal Interactive Project Selector Strip */}
        <div className="svw-project-rail" role="tablist" aria-label="Concept projects">
          {PROJECTS_DATA.map((project, index) => (
            <button
              key={project.id}
              type="button"
              role="tab"
              aria-selected={index === activeIdx}
              className={`svw-project-tab ${index === activeIdx ? "is-active" : ""}`}
              onClick={() => selectProject(index)}
            >
              <span className="svw-tab-num">{project.id}</span>
              <span className="svw-tab-name">{project.title}</span>
              <small>{project.category}</small>
            </button>
          ))}
        </div>

        {/* Main Interactive Showroom Stage */}
        <div className="svw-showroom-card">
          <div className="svw-showroom-info">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.35 }}
              >
                <div className="svw-project-badges">
                  <span className="svw-concept-pill">
                    CONCEPT PROJECT · SELF-INITIATED
                  </span>
                  <span className="svw-project-cat">{activeProject.category}</span>
                </div>

                <h3 className="svw-project-title">{activeProject.title}</h3>
                <h4 className="svw-project-subtitle">{activeProject.subtitle}</h4>
                <p className="svw-project-desc">{activeProject.description}</p>

                <div className="svw-project-controls-row">
                  <MagneticButton
                    type="button"
                    className="svw-btn-primary"
                    onClick={() => onOpenProject?.(activeProject.key)}
                  >
                    Launch Live Demo
                    <ArrowUpRight size={17} />
                  </MagneticButton>

                  <button
                    type="button"
                    className="svw-btn-outline"
                    onClick={() => setFeaturesOpen((prev) => !prev)}
                    aria-expanded={featuresOpen}
                  >
                    Explore Features
                    <ChevronDown
                      size={16}
                      style={{
                        transform: featuresOpen ? "rotate(180deg)" : "none",
                        transition: "transform 0.25s ease",
                      }}
                    />
                  </button>

                  <button
                    type="button"
                    className={`svw-btn-icon ${
                      speakingId === activeProject.id ? "is-speaking" : ""
                    }`}
                    onClick={() => toggleSpeakProject(activeProject)}
                    aria-label={
                      speakingId === activeProject.id
                        ? `Stop narration for ${activeProject.title}`
                        : `Listen to ${activeProject.title} project description`
                    }
                  >
                    {speakingId === activeProject.id ? (
                      <VolumeX size={17} />
                    ) : (
                      <Volume2 size={17} />
                    )}
                    <span>{speakingId === activeProject.id ? "Stop" : "Listen"}</span>
                  </button>
                </div>

                <AnimatePresence>
                  {featuresOpen && (
                    <motion.div
                      className="svw-features-drawer"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ul>
                        {activeProject.features.map((feat) => (
                          <li key={feat}>
                            <Sparkles size={13} aria-hidden="true" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="svw-similar-cta-row">
                  <button
                    type="button"
                    className="svw-text-link"
                    onClick={() => handleWantSimilar(activeProject)}
                  >
                    Want a Website Like This?
                    <ArrowUpRight size={15} />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="svw-showroom-pager">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous concept project"
              >
                <ChevronLeft size={18} />
              </button>
              <span>
                {activeProject.id} / 0{PROJECTS_DATA.length}
              </span>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next concept project"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          {/* 3D Laptop / Smartphone Interactive Device Column */}
          <div className="svw-showroom-visual">
            <div className="svw-device-toolbar">
              <div className="svw-device-switcher" role="group" aria-label="Preview device">
                <button
                  type="button"
                  className={viewMode === "desktop" ? "is-active" : ""}
                  onClick={() => setViewMode("desktop")}
                >
                  <Laptop size={15} />
                  Desktop 3D
                </button>
                <button
                  type="button"
                  className={viewMode === "mobile" ? "is-active" : ""}
                  onClick={() => setViewMode("mobile")}
                >
                  <Smartphone size={15} />
                  Mobile 3D
                </button>
              </div>
              <span className="svw-demo-domain">{activeProject.domain}</span>
            </div>

            <Suspense
              fallback={
                <div className="svw-device-fallback">
                  <div className="svw-device-fallback-screen">
                    <span>{activeProject.category}</span>
                    <h4>{activeProject.title}</h4>
                    <p>{activeProject.subtitle}</p>
                  </div>
                </div>
              }
            >
              <ProjectDeviceShowcase
                project={activeProject}
                viewMode={viewMode}
              />
            </Suspense>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;
