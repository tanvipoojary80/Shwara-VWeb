import { motion } from "motion/react";
import {
  ArrowDownRight,
  Code2,
  Lightbulb,
  Palette,
  Rocket,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Discover",
    subtitle: "Understand the idea",
    icon: <Lightbulb />,
    description:
      "We begin by understanding your idea, business, audience and what you want your digital presence to achieve.",
    detail: "IDEA · GOALS · AUDIENCE",
  },
  {
    number: "02",
    title: "Design",
    subtitle: "Shape the experience",
    icon: <Palette />,
    description:
      "The idea is transformed into a visual direction with thoughtful layouts, typography, colours and interactions.",
    detail: "UI/UX · LAYOUT · INTERACTIONS",
  },
  {
    number: "03",
    title: "Develop",
    subtitle: "Bring it to life",
    icon: <Code2 />,
    description:
      "The approved direction becomes a responsive digital experience designed to work smoothly across devices.",
    detail: "CODE · RESPONSIVE · PERFORMANCE",
  },
  {
    number: "04",
    title: "Deliver",
    subtitle: "Ready for the world",
    icon: <Rocket />,
    description:
      "After final checks and refinements, the experience is prepared for launch and handed over with care.",
    detail: "TEST · REFINE · LAUNCH",
  },
];

function Process() {
  return (
    <section className="process section" id="process">
      <motion.div
        className="process-heading"
        initial={{ opacity: 0, y: 45 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
      >
        <div>
          <span className="eyebrow">HOW WE WORK</span>

          <h2>
            From your first idea
            <span> to the final experience.</span>
          </h2>
        </div>

        <p>
          A simple and collaborative process designed to keep
          you involved while your idea gradually takes shape.
        </p>
      </motion.div>

      <div className="process-line">
        <motion.span
          initial={{ width: 0 }}
          whileInView={{ width: "100%" }}
          viewport={{ once: true }}
          transition={{ duration: 1.4 }}
        />
      </div>

      <div className="process-grid">
        {steps.map((step, index) => (
          <motion.article
            className="process-card"
            key={step.number}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
              delay: index * 0.12,
            }}
            whileHover={{
              y: -8,
            }}
          >
            <div className="process-card-top">
              <span className="process-number">
                {step.number}
              </span>

              <div className="process-icon">
                {step.icon}
              </div>
            </div>

            <span className="process-subtitle">
              {step.subtitle}
            </span>

            <h3>{step.title}</h3>

            <p>{step.description}</p>

            <div className="process-detail">
              <span>{step.detail}</span>

              <ArrowDownRight size={18} />
            </div>
          </motion.article>
        ))}
      </div>

      <motion.div
        className="process-bottom"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{ once: true }}
      >
        <div>
          <span>HAVE AN IDEA?</span>

          <h3>
            It can start with a
            <em> simple conversation.</em>
          </h3>
        </div>

        <a href="#contact">
          Start a Project
          <ArrowDownRight size={18} />
        </a>
      </motion.div>
    </section>
  );
}

export default Process;