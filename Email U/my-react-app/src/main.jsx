import React from "react";
import ReactDOM from "react-dom/client";
import "./style.css";

/* ------------------------------ Icons ------------------------------ */

const FacebookIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="#3b5998">
    <path d="M13.4 21v-6.9h2.3l.35-2.7H13.4V9.68c0-.78.22-1.31 1.34-1.31h1.43V5.95c-.25-.03-1.1-.1-2.08-.1-2.06 0-3.47 1.26-3.47 3.57v1.99H8.3v2.7h2.32V21h2.78z" />
  </svg>
);

const TwitterIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="#1da1f2">
    <path d="M22 5.92c-.75.33-1.55.55-2.37.66a4.1 4.1 0 0 0 1.8-2.27c-.8.48-1.68.81-2.6 1a4.1 4.1 0 0 0-7.1 2.8c0 .32.04.64.1.94A11.65 11.65 0 0 1 3.4 4.79a4.1 4.1 0 0 0 1.27 5.48c-.67-.02-1.3-.2-1.86-.5v.05a4.1 4.1 0 0 0 3.3 4.03 4.2 4.2 0 0 1-1.86.07 4.11 4.11 0 0 0 3.83 2.85A8.23 8.23 0 0 1 2 18.4a11.62 11.62 0 0 0 6.29 1.84c7.55 0 11.68-6.25 11.68-11.67l-.01-.53A8.3 8.3 0 0 0 22 5.92z" />
  </svg>
);

const InstaIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="url(#iggrad)" strokeWidth="2">
    <defs>
      <linearGradient id="iggrad" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0" stopColor="#f9ce34" />
        <stop offset=".5" stopColor="#ee2a7b" />
        <stop offset="1" stopColor="#6228d7" />
      </linearGradient>
    </defs>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r="1.2" fill="#ee2a7b" stroke="none" />
  </svg>
);

const ClockGlyph = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3.5 2" />
  </svg>
);

const MeasureGlyph = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round">
    <path d="M9 6v12M15 6v12" />
    <path d="M9 10h6" strokeWidth="1.8" />
  </svg>
);

const SliderGlyph = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round">
    <path d="M4 9h9M19 9h1" />
    <circle cx="16" cy="9" r="2.2" fill="#fff" stroke="none" />
    <path d="M4 15h1M11 15h9" />
    <circle cx="8" cy="15" r="2.2" fill="#fff" stroke="none" />
  </svg>
);

const UsersGlyph = () => (
  <svg width="16" height="16" viewBox="0 0 24 24">
    <circle cx="12" cy="9" r="3.5" fill="#fff" />
    <path d="M6 19c0-3.2 2.7-5 6-5s6 1.8 6 5z" fill="#fff" />
  </svg>
);

/* --------------------------- Logo & artwork --------------------------- */

const Logo = ({ small }) => (
  <div className={"diamond" + (small ? " small" : "")}>
    <div className="bars">
      <span style={{ height: 8 }} />
      <span style={{ height: 15 }} />
      <span style={{ height: 10 }} />
      <span style={{ height: 17 }} />
      <span style={{ height: 6 }} />
    </div>
  </div>
);

const MailArt = () => (
  <svg viewBox="0 0 220 170" className="mail-art">
    <circle cx="120" cy="85" r="58" fill="#f5c6cd" />
    <g stroke="#e79aa8" strokeWidth="2" strokeLinecap="round">
      <path d="M60 40v8M56 44h8" />
      <path d="M185 30v8M181 34h8" />
      <path d="M195 120v8M191 124h8" />
      <path d="M70 132v6M67 135h6" />
    </g>
    <circle cx="170" cy="22" r="3" fill="#e79aa8" />
    <circle cx="52" cy="95" r="3" fill="#e79aa8" />
    <path d="M28 38l44-18-20 34-6-10z" fill="#f0560f" />
    <path d="M52 54l20-34 4 22z" fill="#d8430a" />
    <path d="M30 64c8 6 18 8 26 6" stroke="#d8430a" strokeWidth="2" fill="none" strokeDasharray="4 4" />
    <path d="M85 45h45l15 15v55H85z" fill="#fff" />
    <path d="M130 45l15 15h-15z" fill="#e8e8ee" />
    <rect x="95" y="60" width="18" height="16" rx="2" fill="#f0a9c0" />
    <g stroke="#c9ccd6" strokeWidth="3" strokeLinecap="round">
      <path d="M95 88h40M95 97h40M103 106h24" />
    </g>
    <path d="M75 95h90v45H75z" fill="#f0560f" />
    <path d="M75 95l45 30 45-30v10l-45 30-45-30z" fill="#d8430a" />
    <path d="M75 140l34-24 11 8 11-8 34 24z" fill="#ff7a33" />
    <circle cx="168" cy="72" r="24" fill="#c4160c" />
    <path d="M168 60c-6 0-9 5-9 10v6l-4 5h26l-4-5v-6c0-5-3-10-9-10z" fill="#fff" />
    <circle cx="168" cy="84" r="3.5" fill="#fff" />
    <path d="M188 92c4-2 7-6 7-10" stroke="#c4160c" strokeWidth="3" fill="none" strokeLinecap="round" />
  </svg>
);

/* ------------------------------ Data ------------------------------ */

const LOREM = "Lorem ipsum dolor sit amet, consectetur adipiscing elit.";

const FEATURES = [
  { title: "Timer", color: "#22c07a", glyph: <ClockGlyph />, desc: LOREM },
  { title: "Measure tool", color: "#f0a63c", glyph: <MeasureGlyph />, desc: LOREM },
  { title: "Slider", color: "#e8726a", glyph: <SliderGlyph />, desc: LOREM },
  { title: "Users", color: "#38a4f5", glyph: <UsersGlyph />, desc: LOREM },
];

/* ------------------------------- App ------------------------------- */

function App() {
  return (
    <div className="page">
      <div className="email">

        {/* HERO */}
        <section className="hero">
          <div className="hero-top">
            <Logo />
            <span className="hero-label">Weekly Newsletter</span>
          </div>
          <div className="hero-main">
            <div className="hero-text">
              <h1>Don't miss out our BIG news!</h1>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Ut augue nulla, mattis eget ante ac.
              </p>
              <button className="cta">Go to your account!</button>
            </div>
            <MailArt />
          </div>
        </section>
        <div className="slant slant-1" />

        {/* FEATURES */}
        <section className="features">
          <p className="eyebrow">New Releases</p>
          <h2>Checkout our amazing features</h2>

          <div className="feature-grid">
            {FEATURES.map((f) => (
              <div className="feature" key={f.title}>
                <span className="f-icon" style={{ background: f.color }}>{f.glyph}</span>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>

          <button className="cta center">Go to your account!</button>
        </section>
        <div className="slant slant-2" />

        {/* FOOTER */}
        <section className="foot">
          <div className="foot-social">
            <button aria-label="Facebook"><FacebookIcon /></button>
            <button aria-label="Twitter"><TwitterIcon /></button>
            <button aria-label="Instagram"><InstaIcon /></button>
          </div>
          <div className="foot-right">
            <Logo small />
            <p>
              You received this email because you signed up on our website
              or made a purchase from us.
            </p>
            <a href="#unsubscribe">Unsubscribe</a>
          </div>
        </section>

      </div>
    </div>
  );
}

/* ---------------------------- Bootstrap ---------------------------- */

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);