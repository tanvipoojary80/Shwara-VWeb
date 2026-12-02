import { motion } from "motion/react";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { BRAND_INFO, SERVICES_DATA } from "../data/portfolioData";
import MagneticButton from "./MagneticButton";

function Footer() {
  return (
    <footer className="svw-footer">
      <div className="svw-container">
        <motion.div
          className="svw-footer-hero"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
        >
          <span className="svw-eyebrow svw-eyebrow--gold">SHWARA VWEB · BEYOND ORDINARY</span>
          <h2 className="svw-footer-headline">
            Let&apos;s build something
            <br />
            <em>extraordinary.</em>
          </h2>
          <div className="svw-footer-cta-row">
            <MagneticButton as="a" href="#contact" className="svw-btn-primary">
              Start a Project
              <ArrowUpRight size={18} />
            </MagneticButton>
            <a href="#reviews" className="svw-btn-secondary">
              Write a Review
            </a>
          </div>
        </motion.div>

        <div className="svw-footer-grid">
          <div className="svw-footer-brand-col">
            <a href="#home" className="svw-logo">
              <span className="svw-logo-icon" aria-hidden="true">
                S
              </span>
              <span className="svw-logo-text">
                Shwara <strong>VWeb</strong>
              </span>
            </a>
            <p className="svw-footer-about">
              Design, development and digital experiences — built with care and
              handed over for your independent growth.
            </p>
            <div className="svw-footer-contact-links">
              <a href={`mailto:${BRAND_INFO.email}`}>
                <Mail size={15} aria-hidden="true" />
                {BRAND_INFO.email}
              </a>
              {BRAND_INFO.phones.map((phoneItem) => (
                <a key={phoneItem.href} href={phoneItem.href}>
                  <Phone size={15} aria-hidden="true" />
                  {phoneItem.display}
                </a>
              ))}
            </div>
          </div>

          <div className="svw-footer-col">
            <h4>Navigation</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#work">Our Work</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#process">Process</a></li>
              <li><a href="#reviews">Reviews</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="svw-footer-col">
            <h4>Services</h4>
            <ul>
              {SERVICES_DATA.map((service) => (
                <li key={service.id}>
                  <a href="#services">{service.title}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="svw-footer-bottom">
          <p>© {new Date().getFullYear()} Shwara VWeb. Founded by Tanvi C P.</p>
          <span>Design · Development · Digital Experiences</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
