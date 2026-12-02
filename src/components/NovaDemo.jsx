import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Menu,
  MoveHorizontal,
  X,
} from "lucide-react";
import "../styles/demos/nova.css";

const projects = [
  {
    id: 1,
    number: "01",
    title: "Serene House",
    type: "Residential",
    location: "Concept Residence",
    year: "2026",
    area: "3,400 sq.ft (Concept)",
    materials: "Honed Travertine · Pale European Oak · Limewash",
    summary:
      "Designed around quiet daylight transitions, recessed joinery and tactile mineral finishes for calm everyday living.",
    className: "nova-serene",
  },
  {
    id: 2,
    number: "02",
    title: "Atelier 08",
    type: "Workspace",
    location: "Concept Studio",
    year: "2026",
    area: "2,150 sq.ft (Concept)",
    materials: "Brushed Aluminium · Smoked Walnut · Acoustic Linen",
    summary:
      "An adaptive creative studio concept balancing collaborative timber tables with hushed acoustic focus alcoves.",
    className: "nova-atelier",
  },
  {
    id: 3,
    number: "03",
    title: "Casa Terra",
    type: "Hospitality",
    location: "Concept Retreat",
    year: "2026",
    area: "5,200 sq.ft (Concept)",
    materials: "Rammed Earth · Terracotta Tile · Hand-trowelled Plaster",
    summary:
      "A boutique sanctuary concept celebrating warm earthen geometry, shaded courtyards and natural cross-ventilation.",
    className: "nova-terra",
  },
];

function NovaDemo({ onBack }) {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [activeProject, setActiveProject] = useState(0);
  const [beforeAmount, setBeforeAmount] = useState(50);
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [detailProject, setDetailProject] = useState(null);

  const project = projects[activeProject];

  function nextProject() {
    setActiveProject((current) =>
      current === projects.length - 1 ? 0 : current + 1
    );
  }

  function previousProject() {
    setActiveProject((current) =>
      current === 0 ? projects.length - 1 : current - 1
    );
  }

  function closeConsultation() {
    setConsultationOpen(false);
    setTimeout(() => {
      setSubmitted(false);
    }, 300);
  }

  function submitConsultation(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <motion.div
      className="nova-demo-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <button className="nova-back" onClick={onBack}>
        <ArrowLeft size={17} />
        Back to Shwara VWeb
      </button>

      {/* NAVBAR */}
      <nav className="nova-navbar">
        <a href="#nova-home" className="nova-logo">
          NOVA<span>SPACE</span>
        </a>

        <div className="nova-navlinks">
          <a href="#nova-projects">Projects</a>
          <a href="#nova-philosophy">Studio</a>
          <a href="#nova-transform">Approach</a>
        </div>

        <button
          className="nova-contact-nav"
          onClick={() => setConsultationOpen(true)}
        >
          Start a Project
          <ArrowRight size={15} />
        </button>

        <button
          className="nova-mobile-button"
          onClick={() => setMobileMenu(!mobileMenu)}
          aria-label="Open navigation"
        >
          {mobileMenu ? <X /> : <Menu />}
        </button>

        {mobileMenu && (
          <div className="nova-mobile-menu">
            <a href="#nova-projects" onClick={() => setMobileMenu(false)}>
              Projects
            </a>
            <a href="#nova-philosophy" onClick={() => setMobileMenu(false)}>
              Studio
            </a>
            <a href="#nova-transform" onClick={() => setMobileMenu(false)}>
              Approach
            </a>
            <button
              onClick={() => {
                setMobileMenu(false);
                setConsultationOpen(true);
              }}
            >
              Start a Project
            </button>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section className="nova-hero" id="nova-home">
        <motion.div
          className="nova-hero-top"
          initial={{ opacity: 0, y: 45 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          <span>INTERIOR ARCHITECTURE / CONCEPT STUDIO</span>

          <h1>
            Spaces
            <span>made</span>
            meaningful.
          </h1>
        </motion.div>

        <motion.div
          className="nova-hero-bottom"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <p>
            We imagine calm, purposeful environments where material, light and
            human experience come together.
          </p>

          <a href="#nova-projects">
            Explore selected work
            <ArrowRight size={16} />
          </a>
        </motion.div>

        <motion.div
          className="nova-hero-architecture"
          initial={{ clipPath: "inset(100% 0 0 0)" }}
          animate={{ clipPath: "inset(0% 0 0 0)" }}
          transition={{ duration: 1.2, delay: 0.4 }}
        >
          <div className="architecture-wall wall-one"></div>
          <div className="architecture-wall wall-two"></div>
          <div className="architecture-window"></div>
          <div className="architecture-floor"></div>
          <div className="architecture-chair">
            <span></span>
          </div>

          <span className="nova-image-caption">
            SERENE HOUSE / CONCEPT 01
          </span>
        </motion.div>
      </section>

      {/* INTRO */}
      <section className="nova-philosophy" id="nova-philosophy">
        <span className="nova-section-number">01</span>

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span>OUR PHILOSOPHY</span>

          <h2>
            We design the space
            <em> between things.</em>
          </h2>

          <p>
            NOVA SPACE is a fictional interior studio concept exploring
            simplicity, proportion, natural materials and the relationship
            between people and the spaces they inhabit.
          </p>
        </motion.div>
      </section>

      {/* PROJECTS */}
      <section className="nova-projects-section" id="nova-projects">
        <div className="nova-project-heading">
          <div>
            <span>02 / SELECTED WORK</span>
            <h2>Projects</h2>
          </div>

          <div className="nova-project-controls">
            <button onClick={previousProject} aria-label="Previous project">
              <ChevronLeft />
            </button>

            <span>
              0{activeProject + 1} / 0{projects.length}
            </span>

            <button onClick={nextProject} aria-label="Next project">
              <ChevronRight />
            </button>
          </div>
        </div>

        {/* Horizontal Quick Gallery Strip */}
        <div
          style={{
            display: "flex",
            gap: "14px",
            overflowX: "auto",
            paddingBottom: "18px",
            marginBottom: "24px",
          }}
        >
          {projects.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveProject(idx)}
              style={{
                minWidth: "210px",
                textAlign: "left",
                padding: "14px 18px",
                borderRadius: "12px",
                border:
                  idx === activeProject
                    ? "1.5px solid #1d1d1b"
                    : "1px solid rgba(29,29,27,0.18)",
                background: idx === activeProject ? "#1d1d1b" : "transparent",
                color: idx === activeProject ? "#e9e7e1" : "#1d1d1b",
                cursor: "pointer",
              }}
            >
              <small style={{ display: "block", opacity: 0.7 }}>
                {item.number} · {item.type.toUpperCase()}
              </small>
              <strong style={{ display: "block", marginTop: "4px", fontSize: "16px" }}>
                {item.title}
              </strong>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            className="nova-featured-project"
            key={project.id}
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -60 }}
            transition={{ duration: 0.45 }}
          >
            <div className={`nova-project-visual ${project.className}`}>
              <div className="nova-room">
                <div className="room-ceiling"></div>
                <div className="room-window"></div>
                <div className="room-sofa"></div>
                <div className="room-table"></div>
                <div className="room-art"></div>
              </div>

              <span>{project.number}</span>
            </div>

            <div className="nova-project-information">
              <span>{project.type}</span>
              <h3>{project.title}</h3>

              <div>
                <p>LOCATION</p>
                <strong>{project.location}</strong>
              </div>

              <div>
                <p>YEAR</p>
                <strong>{project.year}</strong>
              </div>

              <button onClick={() => setDetailProject(project)}>
                View project
                <ArrowRight size={16} />
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* BEFORE / AFTER */}
      <section className="nova-transform" id="nova-transform">
        <div className="nova-transform-heading">
          <span>03 / TRANSFORMATION</span>

          <h2>
            From possibility
            <em> to place.</em>
          </h2>

          <p>
            Drag the control to explore a conceptual before-and-after
            transformation.
          </p>
        </div>

        <div className="comparison-container">
          <div className="comparison-after">
            <div className="after-room">
              <div className="after-window"></div>
              <div className="after-sofa"></div>
              <div className="after-table"></div>
              <div className="after-light"></div>
            </div>

            <span>AFTER</span>
          </div>

          <div
            className="comparison-before"
            style={{ width: `${beforeAmount}%` }}
          >
            <div className="before-room">
              <div className="before-window"></div>
              <div className="before-box box-one"></div>
              <div className="before-box box-two"></div>
            </div>

            <span>BEFORE</span>
          </div>

          <div
            className="comparison-line"
            style={{ left: `${beforeAmount}%` }}
          >
            <div>
              <MoveHorizontal size={19} />
            </div>
          </div>

          <input
            className="comparison-slider"
            type="range"
            min="10"
            max="90"
            value={beforeAmount}
            aria-label="Before and after comparison"
            onChange={(event) => setBeforeAmount(event.target.value)}
          />
        </div>
      </section>

      {/* CTA */}
      <section className="nova-cta">
        <span>HAVE A SPACE IN MIND?</span>

        <h2>
          Let&apos;s shape
          <em> what&apos;s next.</em>
        </h2>

        <button onClick={() => setConsultationOpen(true)}>
          Start a conversation
          <ArrowRight size={18} />
        </button>
      </section>

      {/* FOOTER */}
      <footer className="nova-footer">
        <div className="nova-footer-logo">
          NOVA<span>SPACE</span>
        </div>

        <p>Self-initiated interior design concept created by Shwara VWeb.</p>
        <small>© 2026 NOVA SPACE CONCEPT</small>
      </footer>

      {/* PROJECT DETAIL MODAL */}
      <AnimatePresence>
        {detailProject && (
          <motion.div
            className="nova-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDetailProject(null)}
          >
            <motion.div
              className="nova-modal"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20 }}
            >
              <button
                className="nova-modal-close"
                onClick={() => setDetailProject(null)}
                aria-label="Close project details"
              >
                <X />
              </button>

              <span>
                {detailProject.number} · {detailProject.type.toUpperCase()} CONCEPT
              </span>
              <h2>{detailProject.title}</h2>
              <p>{detailProject.summary}</p>

              <div
                style={{
                  marginTop: "20px",
                  padding: "16px",
                  borderRadius: "12px",
                  background: "rgba(29,29,27,0.06)",
                  display: "grid",
                  gap: "10px",
                  fontSize: "13.5px",
                }}
              >
                <div>
                  <strong>Scale:</strong> {detailProject.area}
                </div>
                <div>
                  <strong>Material Palette:</strong> {detailProject.materials}
                </div>
                <div>
                  <strong>Location:</strong> {detailProject.location}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setDetailProject(null);
                  setConsultationOpen(true);
                }}
                style={{
                  marginTop: "24px",
                  width: "100%",
                  padding: "14px 20px",
                  borderRadius: "999px",
                  border: 0,
                  background: "#1d1d1b",
                  color: "#e9e7e1",
                  display: "inline-flex",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: "8px",
                  cursor: "pointer",
                }}
              >
                Request Concept Consultation
                <ArrowRight size={17} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CONSULTATION MODAL */}
      <AnimatePresence>
        {consultationOpen && (
          <motion.div
            className="nova-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="nova-modal"
              initial={{ opacity: 0, y: 50, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30 }}
            >
              <button
                className="nova-modal-close"
                onClick={closeConsultation}
              >
                <X />
              </button>

              {!submitted ? (
                <>
                  <span>PROJECT ENQUIRY</span>
                  <h2>
                    Tell us about
                    <em> your space.</em>
                  </h2>
                  <p>
                    This is a portfolio demonstration. No enquiry will actually
                    be submitted.
                  </p>

                  <form className="nova-form" onSubmit={submitConsultation}>
                    <label>
                      Your name
                      <input type="text" placeholder="Name" required />
                    </label>

                    <label>
                      Email
                      <input
                        type="email"
                        placeholder="hello@example.com"
                        required
                      />
                    </label>

                    <label>
                      Project type
                      <select defaultValue="">
                        <option value="" disabled>
                          Select project type
                        </option>
                        <option>Residential</option>
                        <option>Commercial</option>
                        <option>Hospitality</option>
                        <option>Workspace</option>
                      </select>
                    </label>

                    <label>
                      Tell us about the project
                      <textarea
                        rows="4"
                        placeholder="A little about your space..."
                        required
                      ></textarea>
                    </label>

                    <button type="submit">
                      Send Demo Enquiry
                      <ArrowRight size={17} />
                    </button>
                  </form>
                </>
              ) : (
                <motion.div
                  className="nova-success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <div>
                    <Check size={30} />
                  </div>
                  <span>DEMO COMPLETE</span>
                  <h2>Enquiry interaction complete.</h2>
                  <p>
                    A real client website could connect this flow to email, a
                    CRM or another backend.
                  </p>
                  <button onClick={closeConsultation}>Continue Exploring</button>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default NovaDemo;
