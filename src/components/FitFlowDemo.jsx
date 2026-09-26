import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Check,
  Clock,
  Dumbbell,
  Flame,
  HeartPulse,
  Menu,
  Play,
  Target,
  Trophy,
  UserRound,
  X,
  Zap,
} from "lucide-react";

const workouts = [
  {
    id: 1,
    title: "Power Start",
    category: "Strength",
    duration: "35 min",
    level: "Beginner",
    calories: "280 kcal",
    icon: <Dumbbell />,
    className: "fit-workout-one",
  },
  {
    id: 2,
    title: "HIIT Burn",
    category: "HIIT",
    duration: "25 min",
    level: "Intermediate",
    calories: "340 kcal",
    icon: <Flame />,
    className: "fit-workout-two",
  },
  {
    id: 3,
    title: "Core Control",
    category: "Strength",
    duration: "20 min",
    level: "Beginner",
    calories: "180 kcal",
    icon: <Target />,
    className: "fit-workout-three",
  },
  {
    id: 4,
    title: "Pulse Run",
    category: "Cardio",
    duration: "40 min",
    level: "Intermediate",
    calories: "420 kcal",
    icon: <HeartPulse />,
    className: "fit-workout-four",
  },
  {
    id: 5,
    title: "Athlete Mode",
    category: "HIIT",
    duration: "45 min",
    level: "Advanced",
    calories: "510 kcal",
    icon: <Zap />,
    className: "fit-workout-five",
  },
  {
    id: 6,
    title: "Endurance Flow",
    category: "Cardio",
    duration: "30 min",
    level: "Beginner",
    calories: "310 kcal",
    icon: <Activity />,
    className: "fit-workout-six",
  },
];

const categories = ["All", "Strength", "HIIT", "Cardio"];

const trainers = [
  {
    name: "Maya",
    specialty: "Strength & Mobility",
    initials: "MY",
  },
  {
    name: "Arjun",
    specialty: "HIIT & Conditioning",
    initials: "AR",
  },
  {
    name: "Rhea",
    specialty: "Cardio & Endurance",
    initials: "RH",
  },
];

function FitFlowDemo({ onBack }) {
  const [category, setCategory] = useState("All");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [selectedWorkout, setSelectedWorkout] = useState(null);
  const [membershipOpen, setMembershipOpen] = useState(false);
  const [joined, setJoined] = useState(false);

  const filteredWorkouts =
    category === "All"
      ? workouts
      : workouts.filter(
          (workout) => workout.category === category
        );

  function closeMembership() {
    setMembershipOpen(false);

    setTimeout(() => {
      setJoined(false);
    }, 300);
  }

  function handleMembership(event) {
    event.preventDefault();
    setJoined(true);
  }

  return (
    <motion.div
      className="fitflow-demo-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* BACK */}

      <button className="fitflow-back" onClick={onBack}>
        <ArrowLeft size={17} />
        Back to Shwara VWeb
      </button>

      {/* NAVBAR */}

      <nav className="fitflow-navbar">
        <a href="#fit-home" className="fitflow-logo">
          FIT<span>FLOW</span>
        </a>

        <div className="fitflow-navlinks">
          <a href="#fit-workouts">Workouts</a>
          <a href="#fit-progress">Progress</a>
          <a href="#fit-trainers">Trainers</a>
        </div>

        <button
          className="fitflow-join-nav"
          onClick={() => setMembershipOpen(true)}
        >
          Join FitFlow
          <ArrowRight size={16} />
        </button>

        <button
          className="fitflow-mobile-button"
          onClick={() => setMobileMenu(!mobileMenu)}
          aria-label="Open navigation"
        >
          {mobileMenu ? <X /> : <Menu />}
        </button>

        {mobileMenu && (
          <div className="fitflow-mobile-menu">
            <a
              href="#fit-workouts"
              onClick={() => setMobileMenu(false)}
            >
              Workouts
            </a>

            <a
              href="#fit-progress"
              onClick={() => setMobileMenu(false)}
            >
              Progress
            </a>

            <a
              href="#fit-trainers"
              onClick={() => setMobileMenu(false)}
            >
              Trainers
            </a>

            <button
              onClick={() => {
                setMobileMenu(false);
                setMembershipOpen(true);
              }}
            >
              Join FitFlow
            </button>
          </div>
        )}
      </nav>

      {/* HERO */}

      <section className="fitflow-hero" id="fit-home">
        <motion.div
          className="fitflow-hero-copy"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="fitflow-eyebrow">
            <Zap size={15} />
            TRAIN SMARTER · MOVE STRONGER
          </div>

          <h1>
            Build your
            <span> strongest</span>
            self.
          </h1>

          <p>
            Guided workouts, meaningful progress and training
            experiences designed to keep you moving.
          </p>

          <div className="fitflow-hero-actions">
            <a href="#fit-workouts">
              Explore workouts
              <ArrowRight size={17} />
            </a>

            <button
              onClick={() => setMembershipOpen(true)}
            >
              Start Training
            </button>
          </div>

          <div className="fitflow-hero-stats">
            <div>
              <strong>40+</strong>
              <span>WORKOUTS</span>
            </div>

            <div>
              <strong>12</strong>
              <span>PROGRAMS</span>
            </div>

            <div>
              <strong>3</strong>
              <span>TRAINING STYLES</span>
            </div>
          </div>
        </motion.div>

        {/* HERO VISUAL */}

        <motion.div
          className="fitflow-hero-visual"
          initial={{ opacity: 0, x: 70 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="fitflow-hero-card">
            <div className="fit-card-top">
              <span>TODAY'S SESSION</span>
              <Activity size={20} />
            </div>

            <div className="fit-athlete">
              <div className="athlete-head"></div>
              <div className="athlete-body"></div>
              <div className="athlete-arm arm-left"></div>
              <div className="athlete-arm arm-right"></div>
              <div className="athlete-leg leg-left"></div>
              <div className="athlete-leg leg-right"></div>
            </div>

            <div className="fit-card-bottom">
              <div>
                <small>FULL BODY</small>
                <strong>Power Session</strong>
              </div>

              <button
                onClick={() =>
                  setSelectedWorkout(workouts[0])
                }
                aria-label="Open workout"
              >
                <Play size={18} fill="currentColor" />
              </button>
            </div>
          </div>

          <motion.div
            className="fit-floating-card fit-calorie-card"
            animate={{ y: [0, -12, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Flame size={20} />

            <div>
              <strong>486</strong>
              <span>CALORIES</span>
            </div>
          </motion.div>

          <motion.div
            className="fit-floating-card fit-streak-card"
            animate={{ y: [0, 10, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Trophy size={20} />

            <div>
              <strong>7 Days</strong>
              <span>ACTIVE STREAK</span>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* STRIP */}

      <div className="fitflow-strip">
        <div>
          <span>STRENGTH</span>
          <Zap />
          <span>ENDURANCE</span>
          <Zap />
          <span>MOBILITY</span>
          <Zap />
          <span>PROGRESS</span>
          <Zap />
          <span>STRENGTH</span>
          <Zap />
          <span>ENDURANCE</span>
        </div>
      </div>

      {/* WORKOUTS */}

      <section
        className="fitflow-workouts"
        id="fit-workouts"
      >
        <div className="fitflow-section-heading">
          <div>
            <span>01 / FIND YOUR FLOW</span>

            <h2>
              Train your way.
            </h2>
          </div>

          <p>
            Choose a workout style and explore training
            sessions designed for different goals and levels.
          </p>
        </div>

        <div className="fitflow-filters">
          {categories.map((item) => (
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
          className="fitflow-workout-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredWorkouts.map((workout) => (
              <motion.article
                layout
                key={workout.id}
                className="fitflow-workout-card"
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
                whileHover={{ y: -8 }}
              >
                <div
                  className={`fit-workout-art ${workout.className}`}
                >
                  <span>{workout.category}</span>

                  <div className="workout-icon">
                    {workout.icon}
                  </div>

                  <button
                    onClick={() =>
                      setSelectedWorkout(workout)
                    }
                    aria-label={`Open ${workout.title}`}
                  >
                    <Play
                      size={18}
                      fill="currentColor"
                    />
                  </button>
                </div>

                <div className="workout-card-content">
                  <h3>{workout.title}</h3>

                  <div>
                    <span>
                      <Clock size={13} />
                      {workout.duration}
                    </span>

                    <span>{workout.level}</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* PROGRESS */}

      <section
        className="fitflow-progress"
        id="fit-progress"
      >
        <motion.div
          className="fitflow-progress-copy"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span>02 / SEE YOUR PROGRESS</span>

          <h2>
            Small wins.
            <em> Big momentum.</em>
          </h2>

          <p>
            A simple training dashboard helps members
            understand consistency, activity and progress
            at a glance.
          </p>

          <button
            onClick={() => setMembershipOpen(true)}
          >
            Start your journey
            <ArrowRight size={17} />
          </button>
        </motion.div>

        <motion.div
          className="fit-dashboard"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="dashboard-header">
            <div>
              <small>WELCOME BACK</small>
              <h3>Your week</h3>
            </div>

            <BarChart3 />
          </div>

          <div className="dashboard-stats">
            <div>
              <Flame />
              <strong>2,840</strong>
              <span>CALORIES</span>
            </div>

            <div>
              <Clock />
              <strong>4h 35m</strong>
              <span>TRAINING</span>
            </div>

            <div>
              <Trophy />
              <strong>7</strong>
              <span>WORKOUTS</span>
            </div>
          </div>

          <div className="weekly-chart">
            {[45, 72, 55, 88, 65, 92, 60].map(
              (height, index) => (
                <div key={index}>
                  <motion.span
                    initial={{ height: 0 }}
                    whileInView={{
                      height: `${height}%`,
                    }}
                    viewport={{ once: true }}
                    transition={{
                      delay: index * 0.08,
                      duration: 0.6,
                    }}
                  ></motion.span>

                  <small>
                    {
                      [
                        "M",
                        "T",
                        "W",
                        "T",
                        "F",
                        "S",
                        "S",
                      ][index]
                    }
                  </small>
                </div>
              )
            )}
          </div>

          <div className="dashboard-goal">
            <div>
              <Target />
              <span>Weekly goal</span>
            </div>

            <strong>78%</strong>

            <div className="goal-track">
              <motion.span
                initial={{ width: 0 }}
                whileInView={{ width: "78%" }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
              ></motion.span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* TRAINERS */}

      <section
        className="fitflow-trainers"
        id="fit-trainers"
      >
        <div className="fitflow-trainer-heading">
          <span>03 / YOUR TEAM</span>

          <h2>
            Train with
            <em> people who care.</em>
          </h2>
        </div>

        <div className="trainer-grid">
          {trainers.map((trainer, index) => (
            <motion.article
              className="trainer-card"
              key={trainer.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.12,
              }}
            >
              <div className="trainer-portrait">
                <UserRound size={70} />
                <span>{trainer.initials}</span>
              </div>

              <span>COACH 0{index + 1}</span>

              <h3>{trainer.name}</h3>

              <p>{trainer.specialty}</p>
            </motion.article>
          ))}
        </div>
      </section>

      {/* CTA */}

      <section className="fitflow-cta">
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{
            opacity: 1,
            scale: 1,
          }}
          viewport={{ once: true }}
        >
          <Zap size={38} />

          <span>YOUR NEXT SESSION STARTS HERE</span>

          <h2>
            Ready to find
            <em> your flow?</em>
          </h2>

          <button
            onClick={() => setMembershipOpen(true)}
          >
            Join FitFlow
            <ArrowRight size={18} />
          </button>
        </motion.div>
      </section>

      {/* FOOTER */}

      <footer className="fitflow-footer">
        <div className="fitflow-footer-logo">
          FIT<span>FLOW</span>
        </div>

        <p>
          Self-initiated fitness platform concept created by
          Shwara VWeb.
        </p>

        <small>© 2026 FITFLOW CONCEPT</small>
      </footer>

      {/* WORKOUT MODAL */}

      <AnimatePresence>
        {selectedWorkout && (
          <motion.div
            className="fit-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="workout-modal"
              initial={{
                opacity: 0,
                scale: 0.92,
                y: 40,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                scale: 0.95,
              }}
            >
              <button
                className="fit-modal-close"
                onClick={() => setSelectedWorkout(null)}
              >
                <X />
              </button>

              <div
                className={`workout-modal-art ${selectedWorkout.className}`}
              >
                {selectedWorkout.icon}

                <div className="modal-play">
                  <Play
                    size={30}
                    fill="currentColor"
                  />
                </div>
              </div>

              <span>
                {selectedWorkout.category}
              </span>

              <h2>
                {selectedWorkout.title}
              </h2>

              <div className="workout-modal-details">
                <div>
                  <Clock />
                  <strong>
                    {selectedWorkout.duration}
                  </strong>
                  <span>DURATION</span>
                </div>

                <div>
                  <Activity />
                  <strong>
                    {selectedWorkout.level}
                  </strong>
                  <span>LEVEL</span>
                </div>

                <div>
                  <Flame />
                  <strong>
                    {selectedWorkout.calories}
                  </strong>
                  <span>ESTIMATE</span>
                </div>
              </div>

              <p>
                This is an interactive concept workout.
                A real fitness platform could connect this
                experience to video lessons, member progress
                and personalised training plans.
              </p>

              <button
                className="start-demo-workout"
                onClick={() => {
                  setSelectedWorkout(null);
                  setMembershipOpen(true);
                }}
              >
                Start Demo Workout
                <ArrowRight size={17} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MEMBERSHIP MODAL */}

      <AnimatePresence>
        {membershipOpen && (
          <motion.div
            className="fit-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="fit-membership-modal"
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
              }}
            >
              <button
                className="fit-modal-close"
                onClick={closeMembership}
              >
                <X />
              </button>

              {!joined ? (
                <>
                  <span>START YOUR JOURNEY</span>

                  <h2>
                    Become a
                    <em> FitFlow member.</em>
                  </h2>

                  <p>
                    Demo membership flow only. No account
                    or payment will actually be created.
                  </p>

                  <form
                    className="fit-membership-form"
                    onSubmit={handleMembership}
                  >
                    <label>
                      Name
                      <input
                        type="text"
                        placeholder="Your name"
                        required
                      />
                    </label>

                    <label>
                      Email
                      <input
                        type="email"
                        placeholder="you@example.com"
                        required
                      />
                    </label>

                    <label>
                      Main goal

                      <select defaultValue="">
                        <option value="" disabled>
                          Choose your goal
                        </option>

                        <option>
                          Build Strength
                        </option>

                        <option>
                          Improve Fitness
                        </option>

                        <option>
                          Increase Endurance
                        </option>

                        <option>
                          Stay Active
                        </option>
                      </select>
                    </label>

                    <button type="submit">
                      Create Demo Membership
                      <ArrowRight size={17} />
                    </button>
                  </form>
                </>
              ) : (
                <motion.div
                  className="fit-join-success"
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

                  <span>DEMO COMPLETE</span>

                  <h2>
                    You're ready to move.
                  </h2>

                  <p>
                    This demonstrates the membership
                    onboarding experience. No real account
                    has been created.
                  </p>

                  <button onClick={closeMembership}>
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

export default FitFlowDemo;