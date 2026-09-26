import { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Mail,
  MessageCircle,
  Phone,
  Sparkles,
} from "lucide-react";

const projectTypes = [
  "Business Website",
  "Portfolio Website",
  "E-Commerce Website",
  "Web Application",
  "Website Redesign",
  "UI/UX Design",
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

function Contact() {
  const [selectedProject, setSelectedProject] = useState("");
  const [selectedBudget, setSelectedBudget] = useState("");
  const [status, setStatus] = useState("");
  const [isSending, setIsSending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    setIsSending(true);
    setStatus("");

    const form = event.target;
    const formData = new FormData(form);

    // Web3Forms access key
    formData.append(
      "access_key",
      "2474175e-7853-45ea-ac4d-4ddd348eb70c"
    );

    // Email subject
    formData.append(
      "subject",
      "New Project Enquiry - Shwara VWeb"
    );

    // Name shown in the email
    formData.append("from_name", "Shwara VWeb Website");

    try {
      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      if (data.success) {
        setStatus("success");

        // Clear form after successful submission
        form.reset();

        setSelectedProject("");
        setSelectedBudget("");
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
    <section className="contact section" id="contact">
      <div className="contact-glow contact-glow-one"></div>
      <div className="contact-glow contact-glow-two"></div>

      {/* CONTACT INTRO */}

      <motion.div
        className="contact-intro"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <span className="eyebrow">START A PROJECT</span>

        <h2>
          Have an idea?
          <span> Let&apos;s make it real.</span>
        </h2>

        <p>
          Whether you already know exactly what you want or
          you&apos;re still shaping the idea, you can start by
          telling me a little about it.
        </p>
      </motion.div>

      <div className="contact-layout">

        {/* LEFT SIDE */}

        <motion.div
          className="contact-info"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="contact-info-top">
            <span>LET&apos;S TALK</span>

            <h3>
              Your next digital experience could start
              <em> right here.</em>
            </h3>

            <p>
              Every project begins with a conversation. Share
              what you&apos;re thinking, what you&apos;re building,
              or even just the problem you&apos;re trying to solve.
            </p>
          </div>

          {/* EMAIL */}

          <div className="contact-method">
            <div className="contact-method-icon">
              <Mail size={20} />
            </div>

            <div>
              <span>EMAIL</span>

              <strong>
                <a href="mailto:tanvicpoojary@gmail.com">
                  tanvicpoojary@gmail.com
                </a>
              </strong>

              <small>
                Have a project in mind? Feel free to get in touch.
              </small>
            </div>
          </div>

          {/* PHONE */}

          <div className="contact-method">
            <div className="contact-method-icon">
              <Phone size={20} />
            </div>

            <div>
              <span>PHONE</span>

              <strong>
                <a href="tel:+918296270519">
                  +91 82962 70519
                </a>
              </strong>

              <small>
                Available for project discussions and enquiries.
              </small>
            </div>
          </div>

          {/* PROJECT ENQUIRIES */}

          <div className="contact-method">
            <div className="contact-method-icon">
              <MessageCircle size={20} />
            </div>

            <div>
              <span>PROJECT ENQUIRIES</span>

              <strong>
                Tell me what you have in mind
              </strong>

              <small>
                New websites, redesigns, web applications and
                creative digital ideas are welcome.
              </small>
            </div>
          </div>

          {/* SMALL NOTE */}

          <div className="contact-note">
            <Sparkles size={18} />

            <p>
              You don&apos;t need to have everything figured out
              before getting in touch. A starting idea is enough.
            </p>
          </div>
        </motion.div>

        {/* CONTACT FORM */}

        <motion.div
          className="contact-form-card"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.7,
            delay: 0.1,
          }}
        >
          <div className="contact-form-heading">
            <span>PROJECT ENQUIRY</span>

            <strong>
              Tell me about your idea.
            </strong>
          </div>

          <form onSubmit={handleSubmit}>

            {/* NAME + EMAIL */}

            <div className="contact-form-row">
              <label>
                YOUR NAME

                <input
                  type="text"
                  name="name"
                  placeholder="How should I address you?"
                  required
                />
              </label>

              <label>
                EMAIL

                <input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  required
                />
              </label>
            </div>

            {/* BUSINESS */}

            <label>
              BUSINESS / BRAND NAME

              <input
                type="text"
                name="business"
                placeholder="Your business or brand (optional)"
              />
            </label>

            {/* PROJECT + BUDGET */}

            <div className="contact-form-row">

              <label>
                PROJECT TYPE

                <div className="contact-select">
                  <select
                    name="project_type"
                    required
                    value={selectedProject}
                    onChange={(event) =>
                      setSelectedProject(event.target.value)
                    }
                  >
                    <option value="" disabled>
                      Select project
                    </option>

                    {projectTypes.map((project) => (
                      <option
                        key={project}
                        value={project}
                      >
                        {project}
                      </option>
                    ))}
                  </select>

                  <ChevronDown size={16} />
                </div>
              </label>

              <label>
                BUDGET RANGE

                <div className="contact-select">
                  <select
                    name="budget"
                    value={selectedBudget}
                    onChange={(event) =>
                      setSelectedBudget(event.target.value)
                    }
                  >
                    <option value="" disabled>
                      Select budget
                    </option>

                    {budgetOptions.map((budget) => (
                      <option
                        key={budget}
                        value={budget}
                      >
                        {budget}
                      </option>
                    ))}
                  </select>

                  <ChevronDown size={16} />
                </div>
              </label>

            </div>

            {/* PROJECT DESCRIPTION */}

            <label>
              TELL ME ABOUT YOUR PROJECT

              <textarea
                name="message"
                rows="6"
                placeholder="What would you like to create? Tell me about your idea, goals or anything you already have in mind..."
                required
              ></textarea>
            </label>

            {/* TIMELINE */}

            <label>
              IDEAL TIMELINE

              <input
                type="text"
                name="timeline"
                placeholder="Example: Within 1 month / Flexible"
              />
            </label>

            {/* SUCCESS MESSAGE */}

            {status === "success" && (
              <div className="contact-demo-notice">
                <Check size={18} />

                <p>
                  Thank you! Your project enquiry has been sent
                  successfully. I&apos;ll get back to you soon.
                </p>
              </div>
            )}

            {/* ERROR MESSAGE */}

            {status === "error" && (
              <div className="contact-demo-notice">
                <p>
                  Something went wrong while sending your enquiry.
                  Please try again or contact me directly by email.
                </p>
              </div>
            )}

            {/* SUBMIT */}

            <button
              type="submit"
              className="contact-submit"
              disabled={isSending}
            >
              {isSending
                ? "Sending..."
                : "Send Project Enquiry"}

              {!isSending && (
                <ArrowUpRight size={18} />
              )}
            </button>

            <small className="contact-form-note">
              Your information will only be used to respond to
              your project enquiry.
            </small>

          </form>
        </motion.div>
      </div>

      {/* FINAL BRAND STATEMENT */}

      <motion.div
        className="contact-final"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <span>SHWARA VWEB</span>

        <h2>
          Your idea.
          <br />

          <em>Your identity.</em>
          <br />

          Built for the web.
        </h2>

        <p>
          Design · Development · Digital Experiences
        </p>
      </motion.div>
    </section>
  );
}

export default Contact;