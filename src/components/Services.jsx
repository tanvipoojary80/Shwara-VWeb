import { Suspense, lazy, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowUpRight,
  Building2,
  CreditCard,
  Globe,
  Layers,
  LayoutDashboard,
  Monitor,
  Plus,
  Minus,
  ShoppingBag,
  Smartphone,
} from "lucide-react";
import { BRAND_INFO, SERVICES_DATA } from "../data/portfolioData";

const ServiceVisualStage = lazy(() => import("./three/ServiceVisualStage"));

const SERVICE_ICONS = {
  browser: Monitor,
  bag: ShoppingBag,
  building: Building2,
  dashboard: LayoutDashboard,
  phone: Smartphone,
  layers: Layers,
  card: CreditCard,
  globe: Globe,
};

function Services({ onSelectServiceEnquiry }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = SERVICES_DATA[activeIndex];

  function handleEnquire(serviceTitle) {
    onSelectServiceEnquiry?.(serviceTitle);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section className="svw-services" id="services">
      <div className="svw-container">
        <motion.div
          className="svw-section-header svw-section-header--light"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
        >
          <span className="svw-eyebrow svw-eyebrow--burgundy">CAPABILITIES · 08 CORE SERVICES</span>
          <div className="svw-header-split">
            <h2>
              Design that looks <em>intentional.</em>
              <br />
              Development that performs.
            </h2>
            <p>
              From bespoke websites and e-commerce platforms to custom web
              applications and launch setup, Shwara VWeb builds digital
              solutions tailored to your business — delivered through clean
              deployment and independent project handover.
            </p>
          </div>
        </motion.div>

        <div className="svw-services-layout">
          {/* Interactive Editorial Accordion Index */}
          <div className="svw-services-list" role="tablist" aria-label="Studio services">
            {SERVICES_DATA.map((service, index) => {
              const isActive = index === activeIndex;
              const IconComponent = SERVICE_ICONS[service.visualType] || Monitor;

              return (
                <div
                  key={service.id}
                  className={`svw-service-item ${isActive ? "is-active" : ""}`}
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={`service-panel-${service.id}`}
                    className="svw-service-trigger"
                    onClick={() => setActiveIndex(index)}
                    onMouseEnter={() => setActiveIndex(index)}
                  >
                    <div className="svw-service-trigger-left">
                      <span className="svw-service-num">{service.number}</span>
                      <span className="svw-service-icon-badge" aria-hidden="true">
                        <IconComponent size={18} />
                      </span>
                      <div className="svw-service-title-group">
                        <h3>{service.title}</h3>
                        <small>{service.shortLabel}</small>
                      </div>
                    </div>

                    <span className="svw-service-toggle" aria-hidden="true">
                      {isActive ? <Minus size={18} /> : <Plus size={18} />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        id={`service-panel-${service.id}`}
                        role="tabpanel"
                        className="svw-service-body"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <div className="svw-service-body-inner">
                          <p>{service.summary}</p>
                          <ul className="svw-service-highlights">
                            {service.highlights.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                          <button
                            type="button"
                            className="svw-service-enquire-btn"
                            onClick={() => handleEnquire(service.title)}
                          >
                            Enquire about {service.title}
                            <ArrowUpRight size={15} />
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Sticky Single-Canvas 3D Showcase Stage */}
          <div className="svw-services-stage-col">
            <div className="svw-service-stage-card">
              <div className="svw-stage-header">
                <span>{activeService.number} / INTERACTIVE PREVIEW</span>
                <strong>{activeService.title}</strong>
              </div>

              <Suspense
                fallback={
                  <div className="svw-service-fallback">
                    <span>{activeService.number}</span>
                    <strong>{activeService.shortLabel}</strong>
                  </div>
                }
              >
                <ServiceVisualStage activeService={activeService} />
              </Suspense>

              <p className="svw-stage-summary">{activeService.summary}</p>
            </div>

            <aside className="svw-handover-notice" aria-label="Project handover policy">
              <span>DEVELOPMENT &amp; HANDOVER MODEL</span>
              <p>{BRAND_INFO.handoverPolicy}</p>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Services;
