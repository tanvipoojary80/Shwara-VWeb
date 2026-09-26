import { motion } from "motion/react";
import {
  ArrowUpRight,
  Heart,
  Sparkles,
} from "lucide-react";

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">

        {/* =========================
            HEADING
        ========================= */}

        <motion.div
          className="about-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">
            ABOUT SHWARA VWEB
          </span>

          <h2>
            Built from curiosity.
            <br />
            <span>Designed with purpose.</span>
          </h2>
        </motion.div>

        {/* =========================
            PHOTO + MY STORY
        ========================= */}

        <div className="about-main-grid">

          {/* FOUNDER PHOTO */}

          <motion.div
            className="about-founder"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="about-photo-wrapper">

              <div className="about-photo-glow"></div>

              <img
                src="/tanvi-profile.jpeg"
                alt="Tanvi C P, founder of Shwara VWeb"
                className="about-photo"
              />

              <div className="about-photo-badge">
                <span>FOUNDER</span>

                <strong>Tanvi C P</strong>

                <small>
                  Designer · Developer
                </small>
              </div>

            </div>
          </motion.div>

          {/* MY STORY */}

          <motion.div
            className="about-story"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className="about-icon">
              <Sparkles size={22} />
            </div>

            <p className="about-intro">
              Hi, I&apos;m <strong>Tanvi C P</strong> — the
              founder, designer and developer behind Shwara VWeb.
            </p>

            <p>
              I started Shwara VWeb from a simple thought: I wanted
              to use my time to build something meaningful while
              learning, experimenting and growing through web design
              and development.
            </p>

            <p>
              I love creating websites and web applications that
              feel modern, interactive and enjoyable to use. For me,
              thoughtful motion, clean design and small interactive
              details can turn a simple website into a memorable
              digital experience.
            </p>

            <p>
              I&apos;m open to exploring ideas across different
              industries and styles. Every business has its own
              personality, so every website should have the freedom
              to feel different too.
            </p>
          </motion.div>

        </div>

        {/* =========================
            SHWARA VWEB STORY
        ========================= */}

        <motion.div
          className="about-name-card"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="about-card-number">
            01
          </span>

          <Heart size={26} />

          <h3>
            A name that carries
            <br />
            a piece of home.
          </h3>

          <p>
            <strong>Shwara</strong> is inspired by Mahalingeshwara,
            a name of Lord Shiva that holds a special connection to
            my hometown, Puttur. The name represents my roots and
            gives the brand a meaning that is deeply personal to me.
          </p>

          <div className="about-divider"></div>

          <p>
            The <strong>V</strong> in <strong>VWeb</strong>{" "}
            represents my mother, <strong>Adv. Veena M.</strong>,
            making the name even more meaningful to me.
          </p>
        </motion.div>

        {/* =========================
            OUR APPROACH
        ========================= */}

        <motion.div
          className="about-belief"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span>OUR APPROACH</span>

          <h3>
            Your idea doesn&apos;t need to fit into our style.
            <br />

            <strong>
              Our creativity should adapt to yours.
            </strong>
          </h3>

          <a href="#contact">
            Let&apos;s create something together
            <ArrowUpRight size={20} />
          </a>
        </motion.div>

      </div>
    </section>
  );
}

export default About;