import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDownRight,
  CheckCircle2,
  Code2,
  KeyRound,
  Lightbulb,
  Palette,
  Rocket,
} from "lucide-react";
import { PROCESS_STEPS } from "../data/portfolioData";
import MagneticButton from "./MagneticButton";

gsap.registerPlugin(ScrollTrigger);

const STEP_ICONS = [
  Lightbulb,
  Palette,
  Code2,
  CheckCircle2,
  Rocket,
  KeyRound,
];

function Process() {
  const sectionRef = useRef(null);
  const progressLineRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion || !sectionRef.current || !progressLineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressLineRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 65%",
            end: "bottom 75%",
            scrub: 0.6,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="svw-process" id="process">
      <div className="svw-container">
        <motion.div
          className="svw-section-header svw-section-header--dark"
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
        >
          <span className="svw-eyebrow svw-eyebrow--gold">HOW WE WORK</span>
          <div className="svw-header-split">
            <h2>
              From your first idea
              <br />
              <em>to independent handover.</em>
            </h2>
            <p>
              A clear, collaborative six-stage workflow designed to take your
              project from initial requirements through design, development,
              testing, deployment and complete client handover.
            </p>
          </div>
        </motion.div>

        {/* Scroll-progressed Timeline Track */}
        <div className="svw-process-track-wrap" aria-hidden="true">
          <div className="svw-process-track">
            <div ref={progressLineRef} className="svw-process-track-fill" />
          </div>
        </div>

        {/* 6-Step Interactive Timeline */}
        <div className="svw-process-grid">
          {PROCESS_STEPS.map((step, index) => {
            const Icon = STEP_ICONS[index] || Lightbulb;
            const isActive = index === activeStep;

            return (
              <motion.article
                key={step.number}
                className={`svw-process-step ${isActive ? "is-active" : ""}`}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                onMouseEnter={() => setActiveStep(index)}
                onClick={() => setActiveStep(index)}
              >
                <div className="svw-step-top">
                  <span className="svw-step-num">{step.number}</span>
                  <div className="svw-step-icon" aria-hidden="true">
                    <Icon size={20} />
                  </div>
                </div>

                <span className="svw-step-sub">{step.subtitle}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>

                <div className="svw-step-footer">
                  <span>{step.detail}</span>
                  <ArrowDownRight size={16} aria-hidden="true" />
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="svw-process-cta"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <span className="svw-eyebrow svw-eyebrow--gold">HAVE AN IDEA?</span>
            <h3>
              It can start with a <em>simple conversation.</em>
            </h3>
          </div>

          <MagneticButton as="a" href="#contact" className="svw-btn-primary">
            Start a Project
            <ArrowDownRight size={17} />
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}

export default Process;
