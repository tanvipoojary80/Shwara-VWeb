import { Suspense, lazy } from "react";
import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight, Code2, Palette, Smartphone, Volume2 } from "lucide-react";
import MagneticButton from "./MagneticButton";

const HeroScene3D = lazy(() => import("./three/HeroScene3D"));

function Hero() {
  return (
    <section className="svw-hero" id="home">
      <div className="svw-hero-texture" aria-hidden="true" />
      <div className="svw-hero-hairline svw-hero-hairline--top" aria-hidden="true" />

      <div className="svw-hero-inner">
        <div className="svw-hero-content">
          <motion.div
            className="svw-hero-kicker"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <span className="svw-kicker-dot" aria-hidden="true" />
            <span>CREATIVE WEB DESIGN &amp; DEVELOPMENT STUDIO</span>
          </motion.div>

          <motion.p
            className="svw-beyond-ordinary"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            Shwara VWeb — <em>Beyond Ordinary.</em>
          </motion.p>

          <h1 className="svw-hero-title">
            <span className="svw-reveal-mask">
              <motion.span
                className="svw-reveal-line"
                initial={{ y: "105%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                We turn ideas into
              </motion.span>
            </span>
            <span className="svw-reveal-mask">
              <motion.span
                className="svw-reveal-line svw-hero-accent"
                initial={{ y: "105%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.85, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
              >
                digital experiences.
              </motion.span>
            </span>
          </h1>

          <motion.p
            className="svw-hero-description"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.52 }}
          >
            Shwara VWeb creates modern, responsive and thoughtfully designed
            websites that help businesses build a powerful digital presence.
          </motion.p>

          <motion.div
            className="svw-hero-buttons"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.65 }}
          >
            <MagneticButton as="a" href="#work" className="svw-btn-primary">
              Explore Our Work
              <ArrowUpRight size={18} />
            </MagneticButton>

            <MagneticButton as="a" href="#contact" className="svw-btn-secondary">
              Start a Project
            </MagneticButton>
          </motion.div>

          <motion.div
            className="svw-hero-pillars"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.8 }}
          >
            <span>
              <Palette size={15} aria-hidden="true" /> UI/UX Design
            </span>
            <span>
              <Code2 size={15} aria-hidden="true" /> Custom Development
            </span>
            <span>
              <Smartphone size={15} aria-hidden="true" /> Responsive Craft
            </span>
            <span>
              <Volume2 size={15} aria-hidden="true" /> Accessible
            </span>
          </motion.div>
        </div>

        <motion.div
          className="svw-hero-stage"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <div className="svw-stage-frame">
            <Suspense
              fallback={
                <div className="svw-hero-fallback" aria-hidden="true">
                  <div className="svw-fallback-orbit svw-fallback-orbit--outer" />
                  <div className="svw-fallback-orbit svw-fallback-orbit--inner" />
                  <div className="svw-fallback-core">
                    <span>S</span>
                  </div>
                </div>
              }
            >
              <HeroScene3D />
            </Suspense>

            <div className="svw-stage-caption">
              <span>INTERACTIVE 3D STUDIO SCULPTURE</span>
              <small>Move cursor to respond</small>
            </div>
          </div>
        </motion.div>
      </div>

      <a href="#services" className="svw-scroll-indicator" aria-label="Scroll to services">
        <span className="svw-scroll-line" aria-hidden="true" />
        <span>SCROLL TO EXPLORE</span>
        <ArrowDown size={14} aria-hidden="true" />
      </a>
    </section>
  );
}

export default Hero;
