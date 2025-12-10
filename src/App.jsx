import React from "react";
import { motion } from "framer-motion";
import heroImg from "./assets/Red Modern Gym And Fitness Instagram Post.png";
import classImg from "./assets/Black & Pink Minimalist Fitness Promotion Gym Fitness Instagram Post (1).png";
import coachImg from "./assets/Red Modern Gym And Fitness Instagram Post.png";

const scrollToId = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
};

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const Navbar = () => (
  <header className="navbar">
    <div className="nav-inner">
      <div className="brand">
        <div className="brand-logo" />
        <div>
          <div className="brand-text-main">DISTRICT LIFT</div>
          <div className="brand-text-sub">Strength · Conditioning · Muscle</div>
        </div>
      </div>
      <nav className="nav-links">
        <button onClick={() => scrollToId("programs")}>Programs</button>
        <button onClick={() => scrollToId("facility")}>Studio</button>
        <button onClick={() => scrollToId("timetable")}>Timetable</button>
        <button onClick={() => scrollToId("coaches")}>Coaches</button>
        <button onClick={() => scrollToId("join")}>Join</button>
      </nav>
    </div>
  </header>
);

const Hero = () => (
  <section className="hero">
    <motion.div
      className="hero-shell"
      initial="hidden"
      animate="visible"
      variants={stagger}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <motion.div variants={fadeInUp}>
        <div className="hero-left-kicker">
          <span className="hero-dot" />
          Modern training club · Limited spots
        </div>
        <h1 className="hero-title">
          Gym design that looks <span className="hero-highlight">premium</span> and feels
          surprisingly personal.
        </h1>
        <p className="hero-sub">
          District Lift is a coaching-first studio for people who want structure, guidance and
          visible progress — without feeling lost on a gym floor.
        </p>
        <div className="hero-actions">
          <button className="btn-primary" onClick={() => scrollToId("join")}>
            Start 7-day intro block
          </button>
          <button className="btn-secondary" onClick={() => scrollToId("programs")}>
            Browse programs
          </button>
        </div>
        <div className="hero-meta">
          <span className="hero-pill">Max 10 people per session</span>
          <span className="hero-pill">6-week strength & hypertrophy cycles</span>
          <span className="hero-pill">Built for busy professionals</span>
        </div>
      </motion.div>

      <motion.div className="hero-right" variants={fadeInUp}>
        <div className="hero-image-wrap">
          <img src={heroImg} alt="District Lift training floor" className="hero-img" />
          {/* <div className="hero-floating-card">
            <div className="hero-floating-title">Tonight at District Lift</div>
            <div className="hero-floating-row">
              <span className="hero-floating-badge">Lower body intensity</span>
              <span className="hero-floating-badge">Week 3 · Hypertrophy</span>
            </div>
            <p style={{ marginTop: "0.4rem", opacity: 0.85 }}>
              Coached back squats, RDLs and split squats. Short finisher so you leave on a high, not
              on the floor.
            </p>
          </div> */}
        </div>
      </motion.div>
    </motion.div>
  </section>
);

const StatsStrip = () => (
  <section className="stats-strip">
    <motion.div
      className="stats-row"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      variants={stagger}
    >
      <motion.div className="stat-item" variants={fadeInUp}>
        <span className="stat-label">Active members</span>
        <span className="stat-value">287</span>
      </motion.div>
      <motion.div className="stat-item" variants={fadeInUp}>
        <span className="stat-label">Coached sessions / day</span>
        <span className="stat-value">14</span>
      </motion.div>
      <motion.div className="stat-item" variants={fadeInUp}>
        <span className="stat-label">Average session rating</span>
        <span className="stat-value">4.9★</span>
      </motion.div>
      <motion.div className="stat-item" variants={fadeInUp}>
        <span className="stat-label">Max people per group</span>
        <span className="stat-value">10</span>
      </motion.div>
    </motion.div>
  </section>
);

const plans = [
  {
    label: "Start here",
    name: "Foundation",
    price: "₹2,499 / month",
    detail: "Perfect if you are new to strength training or returning after a break.",
    features: [
      "3 coached sessions each week",
      "Focus on form, control and confidence",
      "Baseline movement & posture assessment",
      "Simple habit checklist (sleep, steps, protein)",
    ],
  },
  {
    label: "Most chosen",
    name: "Hybrid Build",
    price: "₹3,799 / month",
    detail: "For busy professionals who want muscle, conditioning and visible progress.",
    features: [
      "5 structured sessions per week",
      "Hypertrophy + conditioning in 6-week blocks",
      "Monthly check-ins & measurements",
      "WhatsApp access to a primary coach",
    ],
  },
  {
    label: "High touch",
    name: "Coach Lab",
    price: "₹6,499 / month",
    detail: "For shoots, timelines or sport-specific performance goals.",
    features: [
      "Unlimited group access",
      "Custom periodised roadmap by a coach",
      "Individualised nutrition targets",
      "Weekly accountability voice notes",
    ],
  },
];

const Programs = () => (
  <section id="programs" className="section">
    <div className="section-header">
      <p className="section-kicker">Programs</p>
      <h2 className="section-title">Not random workouts. Actual training blocks.</h2>
      <p className="section-subtitle">
        Every program runs in 6-week cycles with a clear focus for each phase. You will always know
        which lifts you are progressing and why.
      </p>
    </div>
    <motion.div
      className="plan-grid"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={stagger}
    >
      {plans.map((plan) => (
        <motion.article key={plan.name} className="plan-card" variants={fadeInUp}>
          <div className="plan-label">{plan.label}</div>
          <div className="plan-name">{plan.name}</div>
          <div className="plan-price">{plan.price}</div>
          <p className="plan-detail">{plan.detail}</p>
          <ul className="plan-list">
            {plan.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </motion.article>
      ))}
    </motion.div>
  </section>
);

const Experience = () => (
  <section id="facility" className="section">
    <motion.div
      className="split"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={stagger}
    >
      <motion.div variants={fadeInUp}>
        <p className="section-kicker">The studio</p>
        <h2 className="section-title">Designed like a training studio, not a treadmill farm.</h2>
        <p className="copy">
          Platforms, racks, calibrated plates, sled lanes and open floor space. Lighting is warm and
          directional, so you feel focused and confident — not like you are on display.
        </p>
        <ul className="bullets">
          <li>Dedicated platforms for heavy squats and pulls.</li>
          <li>Conditioning lane with sleds, carries and loaded marches.</li>
          <li>Accessory zone with cables, dumbbells and machines.</li>
          <li>Mobility corner with bands, rollers and floor space.</li>
        </ul>
      </motion.div>
      <motion.div variants={fadeInUp}>
        <div className="facility-image-card">
          <img src={classImg} alt="Group strength class" />
        </div>
      </motion.div>
    </motion.div>
  </section>
);

const slots = [
  {
    title: "Dawn strength",
    time: "Mon – Fri · 6:00 / 7:00 / 8:00 AM",
    desc: "Main lifts, accessories and short mobility pieces.",
  },
  {
    title: "After-work hybrid",
    time: "Mon – Fri · 5:30 / 6:30 / 7:30 PM",
    desc: "Strength plus conditioning segments that scale with you.",
  },
  {
    title: "Weekend lab",
    time: "Sat · Strongman & Olympic skills",
    desc: "Practice technical lifts and loaded carries with close coaching.",
  },
  {
    title: "Sunday reset",
    time: "Sun · 8:00 AM",
    desc: "Long mobility, breathwork and easy cardio so you start fresh.",
  },
];

const Timetable = () => (
  <section id="timetable" className="section">
    <div className="section-header">
      <p className="section-kicker">Timetable</p>
      <h2 className="section-title">Sessions that actually fit real-life calendars.</h2>
      <p className="section-subtitle">
        Choose a primary slot and move within the grid whenever work, travel or family plans show
        up. Numbers stay capped so the coaching quality does not drop.
      </p>
    </div>
    <motion.div
      className="timetable-grid"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={stagger}
    >
      {slots.map((slot) => (
        <motion.article key={slot.title} className="slot-card" variants={fadeInUp}>
          <div className="slot-title">{slot.title}</div>
          <div className="slot-meta">{slot.time}</div>
          <div className="slot-meta">{slot.desc}</div>
        </motion.article>
      ))}
    </motion.div>
  </section>
);

const coaches = [
  {
    name: "Rehan Kulkarni",
    role: "Head coach · Strength",
    bio: "Powerlifting background, obsessed with teaching everyday people how to own the barbell safely.",
    tags: ["Squat / Bench / Deadlift", "Beginner friendly", "Posture & setup"],
  },
  {
    name: "Meera Patil",
    role: "Coach · Conditioning",
    bio: "Helps desk-bound professionals build an engine that supports long days, travel and life.",
    tags: ["Cardio for busy people", "Intervals that scale", "Breath & pacing"],
  },
  {
    name: "Arjun Rao",
    role: "Coach · Mobility aware",
    bio: "Bridges the gap between physio and hard training with joint-friendly progressions.",
    tags: ["Mobility flows", "Injury-aware progressions", "Position & control"],
  },
];

const Coaches = () => (
  <section id="coaches" className="section">
    <div className="section-header">
      <p className="section-kicker">Coaches</p>
      <h2 className="section-title">No influencer energy. Just real coaching.</h2>
      <p className="section-subtitle">
        Phones stay away while you are under the bar. Our coaches are on the floor, watching your
        reps and adjusting loads so you do not have to guess.
      </p>
    </div>
    <motion.div
      className="coach-grid"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={stagger}
    >
      {coaches.map((coach) => (
        <motion.article key={coach.name} className="coach-card" variants={fadeInUp}>
          <div className="coach-role">{coach.role}</div>
          <div className="coach-name">{coach.name}</div>
          <p className="coach-bio">{coach.bio}</p>
          <div className="coach-tags">
            {coach.tags.map((tag) => (
              <span key={tag} className="coach-tag">
                {tag}
              </span>
            ))}
          </div>
        </motion.article>
      ))}
    </motion.div>
  </section>
);

const Join = () => (
  <section id="join" className="section">
    <motion.div
      className="lead-band"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={fadeIn}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div>
        <div className="lead-copy-title">Not sure which program fits you best?</div>
        <p className="lead-copy-sub">
          Drop a few details and we will send you a short WhatsApp breakdown of where to start,
          based on your training history, schedule and goals. No spam, no fake urgency.
        </p>
      </div>
      <form
        className="lead-form"
        onSubmit={(e) => {
          e.preventDefault();
          alert(
            "Portfolio demo only. In a real project, connect this form to your CRM, email or WhatsApp API."
          );
        }}
      >
        <div className="field">
          <label className="field-label">Name</label>
          <input className="field-input" placeholder="Your full name" required />
        </div>
        <div className="field">
          <label className="field-label">WhatsApp number</label>
          <input className="field-input" placeholder="+91…" required />
        </div>
        <div className="field">
          <label className="field-label">Main goal</label>
          <select className="field-select" defaultValue="strength">
            <option value="strength">Get stronger</option>
            <option value="muscle">Build muscle</option>
            <option value="fat-loss">Lose fat</option>
            <option value="move-better">Move without pain</option>
          </select>
        </div>
        <button type="submit" className="btn-primary">
          Get my starting plan
        </button>
      </form>
    </motion.div>
  </section>
);

const Footer = () => (
  <footer className="footer">
    <span>© District Lift Training Club · Concept site for portfolio use</span>
    <div className="footer-links">
      <a href="#programs">Programs</a>
      <a href="#timetable">Timetable</a>
      <a href="#join">Join</a>
    </div>
  </footer>
);

const App = () => (
  <div className="app">
    <Navbar />
    <Hero />
    <StatsStrip />
    <main>
      <Programs />
      <Experience />
      <Timetable />
      <Coaches />
      <Join />
    </main>
    <Footer />
  </div>
);

export default App;
