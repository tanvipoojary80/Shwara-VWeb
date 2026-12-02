import { motion } from "motion/react";
import { ArrowUpRight, Heart, Sparkles } from "lucide-react";
import {
  PROTECTED_ABOUT,
  PROTECTED_APPROACH,
  PROTECTED_NAME_STORY,
} from "../data/portfolioData";
import MagneticButton from "./MagneticButton";

function About() {
  return (
    <section className="svw-about" id="about">
      <div className="svw-container">
        {/* Heading */}
        <motion.div
          className="svw-section-header svw-section-header--light"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
        >
          <span className="svw-eyebrow svw-eyebrow--burgundy">
            {PROTECTED_ABOUT.eyebrow}
          </span>
          <h2>
            {PROTECTED_ABOUT.headingLine1}
            <br />
            <em>{PROTECTED_ABOUT.headingLine2}</em>
          </h2>
        </motion.div>

        {/* Asymmetric Editorial Photo + Original Story */}
        <div className="svw-about-grid">
          <motion.div
            className="svw-founder-col"
            initial={{ opacity: 0, clipPath: "inset(12% 0 0 0)" }}
            whileInView={{ opacity: 1, clipPath: "inset(0% 0 0 0)" }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="svw-founder-frame">
              <div className="svw-founder-gold-border" aria-hidden="true" />
              <img
                src={PROTECTED_ABOUT.founderImage}
                alt={PROTECTED_ABOUT.founderImageAlt}
                className="svw-founder-photo"
                loading="lazy"
              />
              <div className="svw-founder-scrim" aria-hidden="true" />
              <div className="svw-founder-badge">
                <span>FOUNDER</span>
                <strong>{PROTECTED_ABOUT.founderName}</strong>
                <small>{PROTECTED_ABOUT.founderRole}</small>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="svw-story-col"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className="svw-story-mark" aria-hidden="true">
              <Sparkles size={18} />
            </div>

            <p className="svw-story-lead">
              Hi, I&apos;m <strong>{PROTECTED_ABOUT.founderName}</strong> — the
              founder, designer and developer behind Shwara VWeb.
            </p>

            {PROTECTED_ABOUT.paragraphs.map((paragraph, idx) => (
              <p key={idx} className="svw-story-body">
                {paragraph}
              </p>
            ))}
          </motion.div>
        </div>

        {/* Dedicated Editorial Centerpiece: A Name That Carries a Piece of Home */}
        <motion.article
          className="svw-name-story-card"
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75 }}
        >
          <div className="svw-name-story-top">
            <span className="svw-name-story-num">{PROTECTED_NAME_STORY.number}</span>
            <span className="svw-name-story-rule" aria-hidden="true" />
            <Heart size={20} className="svw-name-story-heart" aria-hidden="true" />
          </div>

          <div className="svw-name-story-grid">
            <div className="svw-name-story-title-col">
              <span className="svw-eyebrow svw-eyebrow--burgundy">
                THE MEANING BEHIND THE NAME
              </span>
              <h3>{PROTECTED_NAME_STORY.heading}</h3>
            </div>

            <div className="svw-name-story-copy-col">
              <p>
                <strong>Shwara</strong> is inspired by Mahalingeshwara, a name
                of Lord Shiva that holds a special connection to my hometown,
                Puttur. The name represents my roots and gives the brand a
                meaning that is deeply personal to me.
              </p>

              <div className="svw-name-story-divider" aria-hidden="true" />

              <p>
                The <strong>V</strong> in <strong>VWeb</strong> represents my
                mother, <strong>Adv. Veena M.</strong>, making the name even
                more meaningful to me.
              </p>
            </div>
          </div>
        </motion.article>

        {/* Our Approach Statement */}
        <motion.div
          className="svw-approach-banner"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
        >
          <div>
            <span className="svw-eyebrow svw-eyebrow--gold">
              {PROTECTED_APPROACH.eyebrow}
            </span>
            <h3>
              {PROTECTED_APPROACH.line1}
              <br />
              <strong>{PROTECTED_APPROACH.line2}</strong>
            </h3>
          </div>

          <MagneticButton as="a" href="#contact" className="svw-btn-primary">
            {PROTECTED_APPROACH.cta}
            <ArrowUpRight size={18} />
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}

export default About;
