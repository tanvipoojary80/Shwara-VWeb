import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  Clock,
  Coffee,
  MapPin,
  Menu,
  Users,
  X,
} from "lucide-react";

const menuItems = [
  {
    id: 1,
    name: "Honey Cinnamon Latte",
    category: "Coffee",
    price: 220,
    description: "Espresso, steamed milk, wild honey and cinnamon.",
    emoji: "☕",
  },
  {
    id: 2,
    name: "Cold Vanilla Cloud",
    category: "Coffee",
    price: 250,
    description: "Cold brew topped with our soft vanilla cream.",
    emoji: "🥤",
  },
  {
    id: 3,
    name: "Berry Garden Fizz",
    category: "Refreshers",
    price: 210,
    description: "Strawberry, mint, citrus and sparkling water.",
    emoji: "🍓",
  },
  {
    id: 4,
    name: "Peach Iced Tea",
    category: "Refreshers",
    price: 190,
    description: "Black tea, peach, lemon and plenty of ice.",
    emoji: "🍑",
  },
  {
    id: 5,
    name: "Garden Toast",
    category: "Brunch",
    price: 320,
    description: "Sourdough, avocado, greens and roasted tomatoes.",
    emoji: "🥑",
  },
  {
    id: 6,
    name: "Berry Pancakes",
    category: "Brunch",
    price: 340,
    description: "Fluffy pancakes with berries, cream and maple.",
    emoji: "🥞",
  },
];

const menuCategories = [
  "All",
  "Coffee",
  "Refreshers",
  "Brunch",
];

function BloomDemo({ onBack }) {
  const [category, setCategory] = useState("All");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [reservationOpen, setReservationOpen] =
    useState(false);
  const [reserved, setReserved] = useState(false);

  const filteredMenu =
    category === "All"
      ? menuItems
      : menuItems.filter(
          (item) => item.category === category
        );

  function handleReservation(event) {
    event.preventDefault();
    setReserved(true);
  }

  function closeReservation() {
    setReservationOpen(false);

    setTimeout(() => {
      setReserved(false);
    }, 300);
  }

  return (
    <motion.div
      className="bloom-demo-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* BACK TO PORTFOLIO */}

      <button
        className="bloom-back"
        onClick={onBack}
      >
        <ArrowLeft size={17} />
        Back to Shwara VWeb
      </button>

      {/* NAVBAR */}

      <nav className="bloom-navbar">
        <a href="#bloom-home" className="bloom-logo">
          <span>Bloom</span>
          <strong>& Brew</strong>
        </a>

        <div className="bloom-nav-links">
          <a href="#bloom-story">Our Story</a>
          <a href="#bloom-menu">Menu</a>
          <a href="#bloom-visit">Visit</a>
        </div>

        <button
          className="bloom-reserve-nav"
          onClick={() => setReservationOpen(true)}
        >
          Reserve a Table
          <ArrowRight size={16} />
        </button>

        <button
          className="bloom-mobile-button"
          onClick={() => setMobileMenu(!mobileMenu)}
          aria-label="Open menu"
        >
          {mobileMenu ? <X /> : <Menu />}
        </button>

        {mobileMenu && (
          <div className="bloom-mobile-menu">
            <a
              href="#bloom-story"
              onClick={() => setMobileMenu(false)}
            >
              Our Story
            </a>

            <a
              href="#bloom-menu"
              onClick={() => setMobileMenu(false)}
            >
              Menu
            </a>

            <a
              href="#bloom-visit"
              onClick={() => setMobileMenu(false)}
            >
              Visit
            </a>

            <button
              onClick={() => {
                setMobileMenu(false);
                setReservationOpen(true);
              }}
            >
              Reserve a Table
            </button>
          </div>
        )}
      </nav>

      {/* HERO */}

      <section
        className="bloom-hero"
        id="bloom-home"
      >
        <motion.div
          className="bloom-hero-copy"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="bloom-small-title">
            COFFEE · BRUNCH · GOOD DAYS
          </span>

          <h1>
            Made for
            <span> slow mornings.</span>
          </h1>

          <p>
            Thoughtful coffee, fresh food and a little
            corner made for conversations.
          </p>

          <div className="bloom-hero-actions">
            <a href="#bloom-menu">
              Explore our menu
              <ArrowRight size={17} />
            </a>

            <button
              onClick={() => setReservationOpen(true)}
            >
              Book a table
            </button>
          </div>
        </motion.div>

        <motion.div
          className="bloom-hero-art"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 1,
            delay: 0.2,
          }}
        >
          <div className="bloom-circle">
            <motion.div
              className="bloom-cup"
              animate={{
                y: [0, -8, 0],
                rotate: [-2, 2, -2],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <div className="coffee-top">
                <div className="coffee-heart">
                  ♥
                </div>
              </div>

              <span>B&B</span>
            </motion.div>

            <div className="bloom-leaf leaf-one">
              ☘
            </div>

            <div className="bloom-leaf leaf-two">
              ✿
            </div>
          </div>

          <div className="bloom-rating-card">
            <Coffee size={18} />

            <div>
              <strong>Freshly brewed</strong>
              <span>Made with care</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* MARQUEE */}

      <div className="bloom-marquee">
        <div>
          <span>GOOD COFFEE ✿</span>
          <span>FRESH BRUNCH ✿</span>
          <span>SLOW MORNINGS ✿</span>
          <span>WARM CONVERSATIONS ✿</span>
          <span>GOOD COFFEE ✿</span>
          <span>FRESH BRUNCH ✿</span>
        </div>
      </div>

      {/* STORY */}

      <section
        className="bloom-story"
        id="bloom-story"
      >
        <motion.div
          className="bloom-story-art"
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="story-card story-card-one">
            <Coffee size={55} />
            <span>BREWED DAILY</span>
          </div>

          <div className="story-card story-card-two">
            <span>GOOD</span>
            <strong>things</strong>
            <span>TAKE TIME</span>
          </div>
        </motion.div>

        <motion.div
          className="bloom-story-copy"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span>OUR LITTLE STORY</span>

          <h2>
            Come for coffee.
            <em> Stay for a while.</em>
          </h2>

          <p>
            Bloom & Brew is a fictional neighbourhood café
            concept built around simple food, carefully
            brewed coffee and spaces that invite people to
            slow down.
          </p>

          <p>
            This self-initiated concept demonstrates a warm,
            approachable hospitality experience designed by
            Shwara VWeb.
          </p>
        </motion.div>
      </section>

      {/* MENU */}

      <section
        className="bloom-menu-section"
        id="bloom-menu"
      >
        <div className="bloom-menu-heading">
          <div>
            <span>WHAT WE'RE SERVING</span>
            <h2>A little something for everyone.</h2>
          </div>

          <Coffee size={45} />
        </div>

        <div className="bloom-menu-filters">
          {menuCategories.map((item) => (
            <button
              key={item}
              className={
                category === item ? "active" : ""
              }
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <motion.div
          layout
          className="bloom-menu-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredMenu.map((item) => (
              <motion.article
                layout
                className="bloom-menu-card"
                key={item.id}
                initial={{
                  opacity: 0,
                  scale: 0.95,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  scale: 0.95,
                }}
              >
                <div className="menu-emoji">
                  {item.emoji}
                </div>

                <div className="menu-card-top">
                  <span>{item.category}</span>

                  <strong>
                    ₹{item.price}
                  </strong>
                </div>

                <h3>{item.name}</h3>

                <p>{item.description}</p>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* VISIT */}

      <section
        className="bloom-visit"
        id="bloom-visit"
      >
        <div className="bloom-visit-content">
          <span>COME SAY HELLO</span>

          <h2>
            Your table is
            <em> waiting.</em>
          </h2>

          <div className="visit-details">
            <div>
              <MapPin />
              <div>
                <strong>Concept Location</strong>
                <span>
                  Created for portfolio demonstration
                </span>
              </div>
            </div>

            <div>
              <Clock />
              <div>
                <strong>Opening Hours</strong>
                <span>
                  Mon – Sun · 8:00 AM – 9:00 PM
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={() => setReservationOpen(true)}
          >
            Reserve your table
            <ArrowRight size={18} />
          </button>
        </div>

        <div className="bloom-visit-art">
          <div className="visit-flower">
            ✿
          </div>

          <div className="visit-circle-text">
            BLOOM · BREW · BRUNCH · REPEAT ·
          </div>
        </div>
      </section>

      {/* FOOTER */}

      <footer className="bloom-footer">
        <div>
          <span>Bloom</span>
          <strong>& Brew</strong>
        </div>

        <p>
          Self-initiated café concept by Shwara VWeb.
        </p>

        <small>
          © 2026 BLOOM & BREW CONCEPT
        </small>
      </footer>

      {/* RESERVATION MODAL */}

      <AnimatePresence>
        {reservationOpen && (
          <motion.div
            className="reservation-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="reservation-modal"
              initial={{
                opacity: 0,
                y: 50,
                scale: 0.95,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: 30,
                scale: 0.96,
              }}
            >
              <button
                className="reservation-close"
                onClick={closeReservation}
              >
                <X />
              </button>

              {!reserved ? (
                <>
                  <span className="reservation-label">
                    SAVE YOUR SPOT
                  </span>

                  <h2>Reserve a table.</h2>

                  <p>
                    Choose your preferred details below.
                    This is a portfolio demonstration, so
                    no real reservation will be submitted.
                  </p>

                  <form
                    className="reservation-form"
                    onSubmit={handleReservation}
                  >
                    <label>
                      Name
                      <input
                        type="text"
                        placeholder="Your name"
                        required
                      />
                    </label>

                    <div className="reservation-row">
                      <label>
                        <CalendarDays size={16} />
                        Date

                        <input
                          type="date"
                          required
                        />
                      </label>

                      <label>
                        <Clock size={16} />
                        Time

                        <input
                          type="time"
                          required
                        />
                      </label>
                    </div>

                    <label>
                      <Users size={16} />
                      Guests

                      <select defaultValue="2">
                        <option value="1">
                          1 Guest
                        </option>

                        <option value="2">
                          2 Guests
                        </option>

                        <option value="3">
                          3 Guests
                        </option>

                        <option value="4">
                          4 Guests
                        </option>

                        <option value="5">
                          5+ Guests
                        </option>
                      </select>
                    </label>

                    <button type="submit">
                      Confirm Demo Reservation
                      <ArrowRight size={17} />
                    </button>
                  </form>
                </>
              ) : (
                <motion.div
                  className="reservation-success"
                  initial={{
                    opacity: 0,
                    scale: 0.9,
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                  }}
                >
                  <div>
                    <Check size={35} />
                  </div>

                  <span>DEMO COMPLETE</span>

                  <h2>
                    Your table would be reserved!
                  </h2>

                  <p>
                    This interaction demonstrates how a
                    reservation flow could work for a real
                    café website.
                  </p>

                  <button
                    onClick={closeReservation}
                  >
                    Continue Exploring
                  </button>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default BloomDemo;
