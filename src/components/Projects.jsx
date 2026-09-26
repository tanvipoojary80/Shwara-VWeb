import { motion } from "motion/react";
import {
  ArrowUpRight,
  ShoppingBag,
  Coffee,
  House,
  Dumbbell,
  Plane,
  Volume2,
} from "lucide-react";

const projects = [
  {
    id: "01",
    category: "FASHION / E-COMMERCE",
    title: "AURA",
    subtitle: "Premium Fashion Experience",
    description:
      "A luxury fashion store concept featuring editorial layouts, product discovery, filtering and a refined shopping experience.",
    className: "aura-project",
    icon: <ShoppingBag />,
  },
  {
    id: "02",
    category: "CAFÉ / HOSPITALITY",
    title: "Bloom & Brew",
    subtitle: "Coffee, Community & Comfort",
    description:
      "A warm café experience featuring an interactive menu, reservation journey, gallery and responsive mobile interface.",
    className: "bloom-project",
    icon: <Coffee />,
  },
  {
    id: "03",
    category: "INTERIOR / ARCHITECTURE",
    title: "NOVA SPACE",
    subtitle: "Spaces Made Meaningful",
    description:
      "A visual-first interior studio portfolio featuring immersive project galleries and a consultation experience.",
    className: "nova-project",
    icon: <House />,
  },
  {
    id: "04",
    category: "FITNESS / WELLNESS",
    title: "FitFlow",
    subtitle: "Move Better. Live Stronger.",
    description:
      "A modern fitness platform concept with workout discovery, trainer profiles and membership experiences.",
    className: "fit-project",
    icon: <Dumbbell />,
  },
  {
    id: "05",
    category: "TRAVEL / HOSPITALITY",
    title: "StayScape",
    subtitle: "Find Your Next Escape",
    description:
      "A travel and accommodation concept focused on destination discovery, beautiful stays and an intuitive booking journey.",
    className: "stay-project",
    icon: <Plane />,
  },
];

function speakProject(project) {
  window.speechSynthesis.cancel();

  const text = `${project.title}. ${project.subtitle}. ${project.description}. This is a self initiated concept project created to demonstrate the design and development capabilities of Shwara VWeb.`;

  const speech = new SpeechSynthesisUtterance(text);

  speech.rate = 0.95;
  speech.pitch = 1;

  window.speechSynthesis.speak(speech);
}

function Projects({ onOpenProject }) {
  return (
    <section className="projects section" id="work">

      <motion.div
        className="section-heading projects-heading"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span className="eyebrow">SELECTED CONCEPT WORK</span>

        <h2>
          Different industries.
          <span> Different experiences.</span>
        </h2>

        <p>
          Self-initiated concepts created to demonstrate how Shwara VWeb can
          approach different businesses, audiences and digital experiences.
        </p>
      </motion.div>

      <div className="projects-list">

        {projects.map((project, index) => (
          <motion.article
            className={`project-card ${project.className}`}
            key={project.id}
            initial={{ opacity: 0, y: 70 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >

            <div className="project-info">

              <div>
                <span className="concept-label">
                  CONCEPT PROJECT · SELF-INITIATED
                </span>

                <span className="project-category">
                  {project.category}
                </span>
              </div>

              <h3>{project.title}</h3>

              <h4>{project.subtitle}</h4>

              <p>{project.description}</p>

              <div className="project-actions">

                <button
  className="demo-btn"
  onClick={() => onOpenProject?.(project.title)}
>
  View Live Demo
  <ArrowUpRight size={18} />
</button>

                <button
                  className="speak-btn"
                  onClick={() => speakProject(project)}
                  aria-label={`Listen to ${project.title} project description`}
                >
                  <Volume2 size={18} />
                  Listen
                </button>

              </div>

            </div>

            <div className="project-preview">

              <motion.div
                className="project-browser"
                whileHover={{
                  rotateY: -4,
                  rotateX: 3,
                  scale: 1.02,
                }}
                transition={{ duration: 0.35 }}
              >
                <div className="project-browser-bar">
                  <div>
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>

                  <small>{project.title.toLowerCase().replaceAll(" ", "")}.demo</small>
                </div>

                <div className="project-screen">

                  <div className="project-demo-nav">
                    <strong>{project.title}</strong>

                    <div>
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                  </div>

                  <div className="project-demo-content">

                    <motion.div
                      className="project-large-icon"
                      animate={{ y: [0, -8, 0] }}
                      transition={{
                        duration: 4 + index * 0.3,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      {project.icon}
                    </motion.div>

                    <small>{project.category}</small>

                    <h5>{project.subtitle}</h5>

                    <div className="demo-line"></div>
                    <div className="demo-line short"></div>

                    <button>Explore →</button>

                  </div>

                  <div className="project-demo-grid">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>

                </div>

              </motion.div>

              <motion.div
                className="project-mobile"
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <div className="mobile-notch"></div>

                <strong>{project.title}</strong>

                <div className="mobile-art">
                  {project.icon}
                </div>

                <div className="mobile-line"></div>
                <div className="mobile-line small"></div>

                <button>Explore</button>
              </motion.div>

            </div>

          </motion.article>
        ))}

      </div>

    </section>
  );
}

export default Projects;