import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Mail,
  MessageCircle,
  Phone,
  Sparkles,
} from "lucide-react";
import { BRAND_INFO, SERVICES_DATA } from "../data/portfolioData";
import MagneticButton from "./MagneticButton";

const serviceOptions = [
  ...SERVICES_DATA.map((s) => s.title),
  "Something Else",
];

const budgetOptions = [
  "Let's discuss",
  "₹2,000 – ₹5,000",
  "₹5,000 – ₹10,000",
  "₹10,000 – ₹20,000",
  "₹20,000 – ₹40,000",
  "₹40,000+",
];

const timelineOptions = [
  "Flexible",
  "Within 2–4 weeks",
  "1–2 months",
  "2+ months",
];

function Contact({ prefillService = "", prefillNotes = "" }) {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState(prefillService);
  const [clientName, setClientName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [business, setBusiness] = useState("");
  const [message, setMessage] = useState(prefillNotes);
  const [selectedBudget, setSelectedBudget] = useState("");
  const [timeline, setTimeline] = useState("");

  const [validationError, setValidationError] = useState("");
  const [status, setStatus] = useState("");
  const [isSending, setIsSending] = useState(false);

  function nextStep() {
    setValidationError("");
    if (step === 1 && !selectedService) {
      setValidationError("Please choose the service you are looking for.");
      return;
    }
    if (step === 2) {
      if (!clientName.trim()) {
        setValidationError("Please enter your name.");
        return;
      }
      if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        setValidationError("Please enter a valid email address.");
        return;
      }
    }
    setStep((s) => Math.min(3, s + 1));
  }

  function prevStep() {
    setValidationError("");
    setStep((s) => Math.max(1, s - 1));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setValidationError("");
    setStatus("");

    if (!selectedService) {
      setStep(1);
      setValidationError("Please select a required service.");
      return;
    }
    if (!clientName.trim() || !email.trim()) {
      setStep(2);
      setValidationError("Please provide your name and email address.");
      return;
    }
    if (!message.trim() || message.trim().length < 10) {
      setValidationError("Please share a brief description of your project requirements.");
      return;
    }

    setIsSending(true);

    const formData = new FormData();
    formData.append(
      "access_key",
      import.meta.env.VITE_WEB3FORMS_KEY || "2474175e-7853-45ea-ac4d-4ddd348eb70c"
    );
    formData.append("subject", "New Project Enquiry - Shwara VWeb");
    formData.append("from_name", "Shwara VWeb Website");
    formData.append("name", clientName.trim());
    formData.append("email", email.trim());
    formData.append("phone", phone.trim() || "Not provided");
    formData.append("business", business.trim() || "Not provided");
    formData.append("project_type", selectedService);
    formData.append("budget", selectedBudget || "Not specified");
    formData.append("timeline", timeline || "Flexible");
    formData.append("message", message.trim());

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setStatus("success");
        setSelectedService("");
        setClientName("");
        setEmail("");
        setPhone("");
        setBusiness("");
        setMessage("");
        setSelectedBudget("");
        setTimeline("");
        setStep(1);
      } else {
        console.error("Web3Forms error:", data);
        setStatus("error");
      }
    } catch (error) {
      console.error("Submission error:", error);
      setStatus("error");
    } finally {
      setIsSending(false);
    }
  }

  return (
    <section className="svw-contact" id="contact">
      <div className="svw-container">
        <motion.div
          className="svw-section-header svw-section-header--dark"
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
        >
          <span className="svw-eyebrow svw-eyebrow--gold">START A PROJECT</span>
          <div className="svw-header-split">
            <h2>
              Have an idea?
              <br />
              <em>Let&apos;s make it real.</em>
            </h2>
            <p>
              Whether you already know exactly what you want or you&apos;re
              still shaping the idea, you can start by telling me a little about
              it.
            </p>
          </div>
        </motion.div>

        <div className="svw-contact-grid">
          {/* Left: Studio Contact Information */}
          <motion.div
            className="svw-contact-info"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
          >
            <div className="svw-contact-lead">
              <span>LET&apos;S TALK</span>
              <h3>
                Your next digital experience could start{" "}
                <em>right here.</em>
              </h3>
              <p>
                Every project begins with a conversation. Share what you&apos;re
                thinking, what you&apos;re building, or even just the problem
                you&apos;re trying to solve.
              </p>
            </div>

            <div className="svw-contact-methods">
              <div className="svw-contact-method">
                <div className="svw-method-icon" aria-hidden="true">
                  <Mail size={19} />
                </div>
                <div>
                  <span>EMAIL</span>
                  <strong>
                    <a href={`mailto:${BRAND_INFO.email}`}>{BRAND_INFO.email}</a>
                  </strong>
                  <small>Have a project in mind? Feel free to get in touch.</small>
                </div>
              </div>

              <div className="svw-contact-method">
                <div className="svw-method-icon" aria-hidden="true">
                  <Phone size={19} />
                </div>
                <div>
                  <span>PHONE NUMBERS</span>
                  <div className="svw-phone-list">
                    {BRAND_INFO.phones.map((phoneItem) => (
                      <strong key={phoneItem.href}>
                        <a href={phoneItem.href}>{phoneItem.display}</a>
                      </strong>
                    ))}
                  </div>
                  <small>Available for project discussions and enquiries.</small>
                </div>
              </div>

              <div className="svw-contact-method">
                <div className="svw-method-icon" aria-hidden="true">
                  <MessageCircle size={19} />
                </div>
                <div>
                  <span>PROJECT ENQUIRIES</span>
                  <strong>Tell me what you have in mind</strong>
                  <small>
                    Websites, e-commerce stores, real estate portals, web
                    applications and UI/UX design are welcome.
                  </small>
                </div>
              </div>
            </div>

            <div className="svw-contact-note">
              <Sparkles size={17} aria-hidden="true" />
              <p>
                You don&apos;t need to have everything figured out before
                getting in touch. A starting idea is enough.
              </p>
            </div>
          </motion.div>

          {/* Right: Interactive Multi-Step Project Enquiry Card */}
          <motion.div
            className="svw-enquiry-card"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08 }}
          >
            <div className="svw-enquiry-header">
              <div>
                <span>PROJECT ENQUIRY</span>
                <strong>Tell me about your idea.</strong>
              </div>

              <div className="svw-step-dots" aria-label={`Step ${step} of 3`}>
                {[1, 2, 3].map((num) => (
                  <button
                    key={num}
                    type="button"
                    className={`svw-step-dot ${step === num ? "is-active" : ""} ${
                      step > num ? "is-done" : ""
                    }`}
                    onClick={() => {
                      setValidationError("");
                      setStep(num);
                    }}
                    aria-label={`Go to step ${num}`}
                  >
                    {step > num ? <Check size={12} /> : `0${num}`}
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step-1"
                    className="svw-enquiry-step"
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -18 }}
                    transition={{ duration: 0.25 }}
                  >
                    <p className="svw-step-prompt">
                      01. Which service are you interested in?
                    </p>
                    <div className="svw-service-chips" role="radiogroup" aria-label="Required service">
                      {serviceOptions.map((option) => (
                        <button
                          key={option}
                          type="button"
                          role="radio"
                          aria-checked={selectedService === option}
                          className={`svw-service-chip ${
                            selectedService === option ? "is-selected" : ""
                          }`}
                          onClick={() => {
                            setSelectedService(option);
                            setValidationError("");
                          }}
                        >
                          {option}
                        </button>
                      ))}
                    </div>

                    <div className="svw-enquiry-nav svw-enquiry-nav--end">
                      <button
                        type="button"
                        className="svw-btn-primary"
                        onClick={nextStep}
                      >
                        Continue
                        <ArrowRight size={17} />
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step-2"
                    className="svw-enquiry-step"
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -18 }}
                    transition={{ duration: 0.25 }}
                  >
                    <p className="svw-step-prompt">02. Your contact details</p>

                    <div className="svw-field-row">
                      <div className="svw-field-group">
                        <label htmlFor="enq-name">YOUR NAME *</label>
                        <input
                          id="enq-name"
                          type="text"
                          value={clientName}
                          onChange={(e) => setClientName(e.target.value)}
                          placeholder="How should I address you?"
                          required
                        />
                      </div>

                      <div className="svw-field-group">
                        <label htmlFor="enq-email">EMAIL ADDRESS *</label>
                        <input
                          id="enq-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          required
                        />
                      </div>
                    </div>

                    <div className="svw-field-row">
                      <div className="svw-field-group">
                        <label htmlFor="enq-phone">PHONE NUMBER</label>
                        <input
                          id="enq-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 ..."
                        />
                      </div>

                      <div className="svw-field-group">
                        <label htmlFor="enq-business">BUSINESS / BRAND NAME</label>
                        <input
                          id="enq-business"
                          type="text"
                          value={business}
                          onChange={(e) => setBusiness(e.target.value)}
                          placeholder="Optional"
                        />
                      </div>
                    </div>

                    <div className="svw-enquiry-nav">
                      <button
                        type="button"
                        className="svw-btn-outline"
                        onClick={prevStep}
                      >
                        <ArrowLeft size={16} /> Back
                      </button>
                      <button
                        type="button"
                        className="svw-btn-primary"
                        onClick={nextStep}
                      >
                        Continue
                        <ArrowRight size={17} />
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="step-3"
                    className="svw-enquiry-step"
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -18 }}
                    transition={{ duration: 0.25 }}
                  >
                    <p className="svw-step-prompt">
                      03. Scope, requirements &amp; preferences
                    </p>

                    <div className="svw-field-row">
                      <div className="svw-field-group">
                        <label htmlFor="enq-budget">ESTIMATED BUDGET (OPTIONAL)</label>
                        <select
                          id="enq-budget"
                          value={selectedBudget}
                          onChange={(e) => setSelectedBudget(e.target.value)}
                        >
                          <option value="">Select budget range</option>
                          {budgetOptions.map((budget) => (
                            <option key={budget} value={budget}>
                              {budget}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="svw-field-group">
                        <label htmlFor="enq-timeline">PREFERRED TIMELINE (OPTIONAL)</label>
                        <select
                          id="enq-timeline"
                          value={timeline}
                          onChange={(e) => setTimeline(e.target.value)}
                        >
                          <option value="">Select timeline</option>
                          {timelineOptions.map((item) => (
                            <option key={item} value={item}>
                              {item}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="svw-field-group">
                      <label htmlFor="enq-message">PROJECT REQUIREMENTS *</label>
                      <textarea
                        id="enq-message"
                        rows={5}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="What would you like to create? Share your goals, features or references..."
                        required
                      />
                    </div>

                    <div className="svw-enquiry-nav">
                      <button
                        type="button"
                        className="svw-btn-outline"
                        onClick={prevStep}
                      >
                        <ArrowLeft size={16} /> Back
                      </button>

                      <MagneticButton
                        type="submit"
                        className="svw-btn-primary"
                        disabled={isSending}
                      >
                        {isSending ? "Sending..." : "Send Project Enquiry"}
                        {!isSending && <ArrowUpRight size={17} />}
                      </MagneticButton>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {validationError && (
                <div className="svw-form-alert svw-form-alert--error" role="alert">
                  <AlertCircle size={17} />
                  <p>{validationError}</p>
                </div>
              )}

              {status === "success" && (
                <div className="svw-form-alert svw-form-alert--success" role="status">
                  <Check size={17} />
                  <p>
                    Thank you! Your project enquiry has been sent successfully.
                    I&apos;ll get back to you soon to discuss next steps.
                  </p>
                </div>
              )}

              {status === "error" && (
                <div className="svw-form-alert svw-form-alert--error" role="alert">
                  <AlertCircle size={17} />
                  <p>
                    Something went wrong while sending your enquiry. Please try
                    again or contact me directly at {BRAND_INFO.email}.
                  </p>
                </div>
              )}

              <small className="svw-enquiry-policy">
                Scope, pricing and timelines are finalised after reviewing your
                requirements. {BRAND_INFO.handoverPolicy}
              </small>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
