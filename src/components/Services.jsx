import { motion } from "motion/react";
import {
  Palette,
  Code2,
  ShoppingBag,
  Smartphone,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    number: "01",
    icon: <Palette />,
    title: "UI/UX Design",
    description:
      "Thoughtful interfaces designed around real users, clear journeys and strong visual identity.",
  },
  {
    number: "02",
    icon: <Code2 />,
    title: "Web Development",
    description:
      "Fast, responsive and interactive websites built with modern web technologies.",
  },
  {
    number: "03",
    icon: <ShoppingBag />,
    title: "E-Commerce",
    description:
      "Beautiful online shopping experiences designed to make products easy to discover and explore.",
  },
  {
    number: "04",
    icon: <Smartphone />,
    title: "Responsive Design",
    description:
      "Experiences that adapt naturally across desktop, tablet and mobile screens.",
  },
];

function Services() {
  return (
    <section className="services section" id="services">
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
      >
        <span className="eyebrow">WHAT WE DO</span>

        <h2>
          Design that looks good.
          <span> Development that works.</span>
        </h2>

        <p>
          From the first idea to the final responsive experience, Shwara VWeb
          combines design and development to create memorable digital products.
        </p>
      </motion.div>

      <div className="services-grid">
        {services.map((service, index) => (
          <motion.article
            className="service-card"
            key={service.title}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.12 }}
            whileHover={{ y: -10 }}
          >
            <div className="service-top">
              <span className="service-number">{service.number}</span>

              <div className="service-icon">{service.icon}</div>
            </div>

            <h3>{service.title}</h3>
            <p>{service.description}</p>

            <span className="service-arrow">
              Explore <ArrowUpRight size={17} />
            </span>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default Services;