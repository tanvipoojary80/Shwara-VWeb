import { motion } from "motion/react";
import {
  ArrowUpRight,
  Code2,
  Palette,
  Smartphone,
  Sparkles,
  Volume2,
} from "lucide-react";

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-glow glow-one"></div>
      <div className="hero-glow glow-two"></div>
      <div className="hero-grid"></div>

      <div className="hero-content">

        <motion.div
          className="hero-badge"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Sparkles size={16} />
          Creative Web Design & Development Studio
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
        >
          We turn ideas into
          <span className="gradient-text"> digital experiences.</span>
        </motion.h1>

        <motion.p
          className="hero-description"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          Shwara VWeb creates modern, responsive and thoughtfully designed
          websites that help businesses build a powerful digital presence.
        </motion.p>

        <motion.div
          className="hero-buttons"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          <a href="#contact" className="primary-btn">
            Start a Project
            <ArrowUpRight size={19} />
          </a>

          <a href="#work" className="secondary-btn">
            Explore Our Work
          </a>
        </motion.div>

        <motion.div
          className="hero-features"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
        >
          <span><Palette size={17} /> UI/UX Design</span>
          <span><Code2 size={17} /> Development</span>
          <span><Smartphone size={17} /> Responsive</span>
          <span><Volume2 size={17} /> Accessible</span>
        </motion.div>

      </div>

      <motion.div
        className="hero-visual"
        initial={{ opacity: 0, x: 80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.6 }}
      >

        <div className="browser-card">

          <div className="browser-top">
            <div>
              <span></span>
              <span></span>
              <span></span>
            </div>

            <div className="browser-address">
              shwaravweb.com
            </div>
          </div>

          <div className="browser-body">

            <div className="mini-nav">
              <div className="mini-logo">S</div>
              <div className="mini-links">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>

            <div className="mini-hero">
              <span className="mini-label">DIGITAL STUDIO</span>
              <div className="mini-title"></div>
              <div className="mini-title short"></div>
              <div className="mini-text"></div>
              <div className="mini-text shorter"></div>

              <div className="mini-button">
                Start Project →
              </div>
            </div>

            <div className="mini-cards">
              <div></div>
              <div></div>
              <div></div>
            </div>

          </div>

        </div>

        <motion.div
          className="floating-card design-card"
          animate={{ y: [0, -12, 0] }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Palette size={22} />
          <div>
            <strong>UI/UX</strong>
            <small>Thoughtful design</small>
          </div>
        </motion.div>

        <motion.div
          className="floating-card code-card"
          animate={{ y: [0, 14, 0] }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Code2 size={22} />
          <div>
            <strong>Development</strong>
            <small>Built to perform</small>
          </div>
        </motion.div>

      </motion.div>

      <div className="scroll-indicator">
        <span>SCROLL TO EXPLORE</span>
        <div className="scroll-line"></div>
      </div>

    </section>
  );
}

export default Hero;