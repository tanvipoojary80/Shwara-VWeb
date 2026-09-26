import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  ChevronDown,
  Compass,
  Heart,
  Hotel,
  MapPin,
  Menu,
  Search,
  Star,
  Users,
  Waves,
  X,
} from "lucide-react";

const stays = [
  {
    id: 1,
    name: "Azure Cove",
    location: "Coastal Escape",
    type: "Beach",
    price: 8500,
    rating: "4.9",
    className: "stay-azure",
    icon: <Waves />,
  },
  {
    id: 2,
    name: "Solitude House",
    location: "Mountain Retreat",
    type: "Mountain",
    price: 7200,
    rating: "4.8",
    className: "stay-solitude",
    icon: <Compass />,
  },
  {
    id: 3,
    name: "The Palm Residence",
    location: "Tropical Hideaway",
    type: "Beach",
    price: 9400,
    rating: "4.9",
    className: "stay-palm",
    icon: <Hotel />,
  },
  {
    id: 4,
    name: "Forest Frame",
    location: "Woodland Stay",
    type: "Nature",
    price: 6800,
    rating: "4.7",
    className: "stay-forest",
    icon: <Compass />,
  },
  {
    id: 5,
    name: "Casa Lumi",
    location: "Design District",
    type: "City",
    price: 7900,
    rating: "4.8",
    className: "stay-lumi",
    icon: <Hotel />,
  },
  {
    id: 6,
    name: "Cliff & Sky",
    location: "Highland Escape",
    type: "Mountain",
    price: 8900,
    rating: "4.9",
    className: "stay-cliff",
    icon: <Compass />,
  },
];

const stayTypes = [
  "All",
  "Beach",
  "Mountain",
  "Nature",
  "City",
];

function StayScapeDemo({ onBack }) {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [activeType, setActiveType] = useState("All");
  const [selectedStay, setSelectedStay] = useState(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [booked, setBooked] = useState(false);

  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");

  const filteredStays =
    activeType === "All"
      ? stays
      : stays.filter((stay) => stay.type === activeType);

  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 0;

    const start = new Date(checkIn);
    const end = new Date(checkOut);

    const difference =
      (end.getTime() - start.getTime()) /
      (1000 * 60 * 60 * 24);

    return difference > 0 ? difference : 0;
  }, [checkIn, checkOut]);

  const bookingTotal =
    selectedStay && nights > 0
      ? selectedStay.price * nights
      : 0;

  function openBooking(stay) {
    setSelectedStay(stay);
    setBooked(false);
    setBookingOpen(true);
  }

  function closeBooking() {
    setBookingOpen(false);

    setTimeout(() => {
      setBooked(false);
    }, 300);
  }

  function handleBooking(event) {
    event.preventDefault();

    if (!selectedStay || nights <= 0) {
      return;
    }

    setBooked(true);
  }

  return (
    <motion.div
      className="stayscape-demo-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* BACK */}

      <button
        className="stayscape-back"
        onClick={onBack}
      >
        <ArrowLeft size={17} />
        Back to Shwara VWeb
      </button>

      {/* NAVBAR */}

      <nav className="stayscape-navbar">
        <a
          href="#stay-home"
          className="stayscape-logo"
        >
          Stay<span>Scape</span>
        </a>

        <div className="stayscape-navlinks">
          <a href="#stay-discover">Discover</a>
          <a href="#stay-collection">Stays</a>
          <a href="#stay-story">Why StayScape</a>
        </div>

        <a
          href="#stay-collection"
          className="stayscape-explore-nav"
        >
          Find a Stay
          <ArrowRight size={15} />
        </a>

        <button
          className="stayscape-mobile-button"
          onClick={() => setMobileMenu(!mobileMenu)}
          aria-label="Open navigation"
        >
          {mobileMenu ? <X /> : <Menu />}
        </button>

        {mobileMenu && (
          <div className="stayscape-mobile-menu">
            <a
              href="#stay-discover"
              onClick={() => setMobileMenu(false)}
            >
              Discover
            </a>

            <a
              href="#stay-collection"
              onClick={() => setMobileMenu(false)}
            >
              Stays
            </a>

            <a
              href="#stay-story"
              onClick={() => setMobileMenu(false)}
            >
              Why StayScape
            </a>
          </div>
        )}
      </nav>

      {/* HERO */}

      <section
        className="stayscape-hero"
        id="stay-home"
      >
        <div className="stay-sun"></div>

        <motion.div
          className="stayscape-hero-copy"
          initial={{ opacity: 0, y: 45 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span>
            CURATED STAYS · BEAUTIFUL PLACES
          </span>

          <h1>
            Find your
            <em> next escape.</em>
          </h1>

          <p>
            Thoughtfully selected stays for slow mornings,
            spontaneous weekends and journeys worth
            remembering.
          </p>
        </motion.div>

        <motion.div
          className="stay-search-box"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.4,
            duration: 0.7,
          }}
        >
          <div>
            <MapPin size={17} />

            <span>
              <small>WHERE</small>
              Anywhere beautiful
            </span>
          </div>

          <div>
            <CalendarDays size={17} />

            <span>
              <small>WHEN</small>
              Choose your dates
            </span>
          </div>

          <div>
            <Users size={17} />

            <span>
              <small>GUESTS</small>
              2 travellers
            </span>
          </div>

          <a href="#stay-collection">
            <Search size={18} />
          </a>
        </motion.div>

        {/* SCENERY */}

        <motion.div
          className="stayscape-landscape"
          initial={{
            opacity: 0,
            y: 80,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1,
            delay: 0.2,
          }}
        >
          <div className="stay-mountain mountain-back"></div>
          <div className="stay-mountain mountain-front"></div>

          <div className="stay-water"></div>

          <div className="stay-house">
            <div className="stay-house-roof"></div>
            <div className="stay-house-window"></div>
            <div className="stay-house-door"></div>
          </div>

          <div className="stay-tree tree-one"></div>
          <div className="stay-tree tree-two"></div>
          <div className="stay-tree tree-three"></div>

          <span>
            SOMEWHERE WORTH STAYING
          </span>
        </motion.div>
      </section>

      {/* DISCOVER */}

      <section
        className="stay-discover"
        id="stay-discover"
      >
        <span>01 / DISCOVER DIFFERENTLY</span>

        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
        >
          Not just somewhere
          <em> to sleep.</em>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          StayScape is a fictional travel concept built
          around discovering places with personality,
          thoughtful design and memorable surroundings.
        </motion.p>
      </section>

      {/* STAYS */}

      <section
        className="stay-collection"
        id="stay-collection"
      >
        <div className="stay-collection-heading">
          <div>
            <span>02 / CURATED STAYS</span>
            <h2>Places to disappear to.</h2>
          </div>

          <Compass size={45} />
        </div>

        <div className="stay-filters">
          {stayTypes.map((type) => (
            <button
              key={type}
              className={
                activeType === type ? "active" : ""
              }
              onClick={() => setActiveType(type)}
            >
              {type}
            </button>
          ))}
        </div>

        <motion.div
          layout
          className="stay-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredStays.map((stay) => (
              <motion.article
                layout
                className="stay-card"
                key={stay.id}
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
                <div
                  className={`stay-card-image ${stay.className}`}
                >
                  <button
                    className="stay-heart"
                    aria-label="Save stay"
                  >
                    <Heart size={17} />
                  </button>

                  <div className="stay-illustration">
                    {stay.icon}

                    <div className="mini-stay-house">
                      <span></span>
                    </div>
                  </div>

                  <span className="stay-type">
                    {stay.type}
                  </span>
                </div>

                <div className="stay-card-content">
                  <div className="stay-card-heading">
                    <div>
                      <h3>{stay.name}</h3>

                      <span>
                        <MapPin size={12} />
                        {stay.location}
                      </span>
                    </div>

                    <div className="stay-rating">
                      <Star
                        size={12}
                        fill="currentColor"
                      />
                      {stay.rating}
                    </div>
                  </div>

                  <div className="stay-price-row">
                    <p>
                      <strong>
                        ₹
                        {stay.price.toLocaleString(
                          "en-IN"
                        )}
                      </strong>
                      / night
                    </p>

                    <button
                      onClick={() =>
                        openBooking(stay)
                      }
                    >
                      View Stay
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* STORY */}

      <section
        className="stayscape-story"
        id="stay-story"
      >
        <motion.div
          className="stay-story-visual"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{
            opacity: 1,
            x: 0,
          }}
          viewport={{ once: true }}
        >
          <div className="story-sun"></div>

          <div className="story-mountain-one"></div>
          <div className="story-mountain-two"></div>

          <div className="story-cabin">
            <span></span>
          </div>

          <small>
            SLOW DOWN / LOOK AROUND
          </small>
        </motion.div>

        <motion.div
          className="stay-story-copy"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
        >
          <span>03 / WHY STAYSCAPE</span>

          <h2>
            Travel should
            <em> feel like something.</em>
          </h2>

          <p>
            From the first search to the final booking
            summary, StayScape explores how a calm,
            visual-first travel platform could make finding
            the right stay feel effortless.
          </p>

          <div className="stay-benefits">
            <div>
              <strong>01</strong>
              <span>Curated discovery</span>
            </div>

            <div>
              <strong>02</strong>
              <span>Simple booking</span>
            </div>

            <div>
              <strong>03</strong>
              <span>Responsive experience</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* CTA */}

      <section className="stayscape-cta">
        <Compass size={35} />

        <span>WHERE TO NEXT?</span>

        <h2>
          Your next story
          <em> starts somewhere.</em>
        </h2>

        <a href="#stay-collection">
          Find your stay
          <ArrowRight size={18} />
        </a>
      </section>

      {/* FOOTER */}

      <footer className="stayscape-footer">
        <div>
          Stay<span>Scape</span>
        </div>

        <p>
          Self-initiated travel concept created by
          Shwara VWeb.
        </p>

        <small>
          © 2026 STAYSCAPE CONCEPT
        </small>
      </footer>

      {/* BOOKING MODAL */}

      <AnimatePresence>
        {bookingOpen && selectedStay && (
          <motion.div
            className="stay-booking-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="stay-booking-modal"
              initial={{
                opacity: 0,
                y: 50,
                scale: 0.96,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: 30,
              }}
            >
              <button
                className="stay-booking-close"
                onClick={closeBooking}
              >
                <X />
              </button>

              {!booked ? (
                <>
                  <span className="booking-label">
                    PLAN YOUR STAY
                  </span>

                  <h2>{selectedStay.name}</h2>

                  <p className="booking-location">
                    <MapPin size={14} />
                    {selectedStay.location}
                  </p>

                  <div
                    className={`booking-preview ${selectedStay.className}`}
                  >
                    <div className="booking-house">
                      <span></span>
                    </div>

                    {selectedStay.icon}
                  </div>

                  <form
                    className="stay-booking-form"
                    onSubmit={handleBooking}
                  >
                    <div className="stay-date-row">
                      <label>
                        Check in
                        <input
                          type="date"
                          value={checkIn}
                          onChange={(event) =>
                            setCheckIn(
                              event.target.value
                            )
                          }
                          required
                        />
                      </label>

                      <label>
                        Check out
                        <input
                          type="date"
                          value={checkOut}
                          onChange={(event) =>
                            setCheckOut(
                              event.target.value
                            )
                          }
                          required
                        />
                      </label>
                    </div>

                    <label>
                      Guests

                      <select
                        value={guests}
                        onChange={(event) =>
                          setGuests(
                            event.target.value
                          )
                        }
                      >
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
                          5 Guests
                        </option>
                      </select>
                    </label>

                    {nights > 0 && (
                      <div className="booking-summary">
                        <div>
                          <span>
                            ₹
                            {selectedStay.price.toLocaleString(
                              "en-IN"
                            )}{" "}
                            × {nights} night
                            {nights > 1 ? "s" : ""}
                          </span>

                          <strong>
                            ₹
                            {bookingTotal.toLocaleString(
                              "en-IN"
                            )}
                          </strong>
                        </div>

                        <div>
                          <span>Guests</span>
                          <strong>{guests}</strong>
                        </div>

                        <div className="booking-total">
                          <span>Demo total</span>

                          <strong>
                            ₹
                            {bookingTotal.toLocaleString(
                              "en-IN"
                            )}
                          </strong>
                        </div>
                      </div>
                    )}

                    {checkIn &&
                      checkOut &&
                      nights === 0 && (
                        <p className="stay-date-error">
                          Check-out must be after
                          check-in.
                        </p>
                      )}

                    <button
                      type="submit"
                      disabled={nights <= 0}
                    >
                      Confirm Demo Booking
                      <ArrowRight size={17} />
                    </button>

                    <small>
                      Portfolio demonstration only. No
                      reservation or payment will be made.
                    </small>
                  </form>
                </>
              ) : (
                <motion.div
                  className="stay-booking-success"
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
                    <Check size={32} />
                  </div>

                  <span>DEMO BOOKING COMPLETE</span>

                  <h2>
                    Your escape is ready.
                  </h2>

                  <p>
                    This demonstrates a travel booking
                    experience. No real reservation or
                    payment has been created.
                  </p>

                  <button onClick={closeBooking}>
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

export default StayScapeDemo;