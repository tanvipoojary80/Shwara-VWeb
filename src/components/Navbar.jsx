import { useState } from "react";
import { motion } from "motion/react";
import { Menu, X, ArrowUpRight } from "lucide-react";

function Navbar() {
  const [open, setOpen] = useState(false);

  const links = ["Home", "Services", "Work", "About", "Process", "Contact"];

  return (
    <motion.header
      className="navbar"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <a href="#home" className="logo">
        <span className="logo-icon">S</span>

        <span>
          Shwara <strong>VWeb</strong>
        </span>
      </a>

      <nav className={open ? "nav-links active" : "nav-links"}>
        {links.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            onClick={() => setOpen(false)}
          >
            {link}
          </a>
        ))}
      </nav>

      <a href="#contact" className="nav-cta">
        Start a Project
        <ArrowUpRight size={18} />
      </a>

      <button
        className="menu-button"
        onClick={() => setOpen(!open)}
        aria-label="Open navigation menu"
      >
        {open ? <X /> : <Menu />}
      </button>
    </motion.header>
  );
}

export default Navbar;