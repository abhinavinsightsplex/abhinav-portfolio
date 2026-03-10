import React, { useState, useEffect } from "react";
import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["Home", "About", "Experience", "Projects", "Skills", "Contact"];

const PROJECTS = [
  {
    title: "AI Voice Assistant",
    desc: "Python-based intelligent voice assistant leveraging NLP to process and respond to user commands with automation logic.",
    stack: ["Python", "NLP", "Automation"],
    icon: "🎙️",
    color: "#00ff9d",
  },
  {
    title: "Full Stack E-Commerce",
    desc: "End-to-end e-commerce platform with Java backend, REST API design, CRUD database operations, and scalable SQL integration.",
    stack: ["Java", "SQL", "REST API"],
    icon: "🛒",
    color: "#00c8ff",
  },
  {
    title: "DB Management System",
    desc: "Relational database-driven management system with optimized schema design, complex SQL queries, and backend data processing.",
    stack: ["PostgreSQL", "MySQL", "SQL"],
    icon: "🗄️",
    color: "#a78bfa",
  },
];

const SKILLS = [
  { cat: "Languages", items: ["Python", "Java", "SQL"], color: "#00ff9d" },
  { cat: "AI / ML", items: ["Machine Learning", "Deep Learning", "NLP", "Generative AI"], color: "#00c8ff" },
  { cat: "Libraries", items: ["Pandas", "NumPy", "Matplotlib", "TensorFlow"], color: "#a78bfa" },
  { cat: "Databases", items: ["MySQL", "PostgreSQL", "CRUD Operations"], color: "#f59e0b" },
  { cat: "Tools", items: ["Git", "GitHub", "Linux"], color: "#f472b6" },
  { cat: "Concepts", items: ["SDLC", "Debugging", "Automation", "Data Preprocessing"], color: "#34d399" },
];

const EXPERIENCE = [
  {
    role: "Software Engineer",
    company: "InsightsPlex Technologies Pvt Ltd",
    period: "Apr 2025 – Sep 2025",
    type: "Full-Time",
    color: "#00ff9d",
    points: [
      "Developed backend modules using Python and SQL across multiple system components",
      "Wrote and optimized 20+ SQL queries and CRUD operations",
      "Identified and resolved 10+ backend defects through root cause analysis",
      "Automated repetitive database validation tasks using Python logic",
    ],
  },
  {
    role: "AI & ML Intern",
    company: "Current Internship",
    period: "Present",
    type: "Internship",
    color: "#00c8ff",
    points: [
      "Working on ML algorithms and AI model development",
      "Data preprocessing using Python, Pandas, and NumPy",
      "Learning automation workflows and AI system implementation",
    ],
  },
  {
    role: "Web Development Intern",
    company: "Vertebrate IT and Business Services",
    period: "2024",
    type: "Internship",
    color: "#a78bfa",
    points: [
      "Developed backend modules using Java and SQL",
      "Performed debugging and improved application performance",
      "Supported backend system functionality",
    ],
  },
];

function TypeWriter({ texts }) {
  const [displayed, setDisplayed] = useState("");
  const [idx, setIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = texts[idx];
    let timeout;
    if (!deleting && charIdx < current.length) {
      timeout = setTimeout(() => setCharIdx(c => c + 1), 60);
    } else if (!deleting && charIdx === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => setCharIdx(c => c - 1), 35);
    } else if (deleting && charIdx === 0) {
      setDeleting(false);
      setIdx(i => (i + 1) % texts.length);
    }
    setDisplayed(current.slice(0, charIdx));
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, idx, texts]);

  return (
    <span style={{ color: "#00ff9d" }}>
      {displayed}<span style={{ animation: "blink 1s step-end infinite", opacity: 1 }}>|</span>
    </span>
  );
}

function NavBar({ active, setActive }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (section) => {
    const el = document.getElementById(section.toLowerCase());
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setActive(section);
    setMenuOpen(false);
  };

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? "rgba(5,8,15,0.92)" : "transparent",
      backdropFilter: scrolled ? "blur(18px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(0,255,157,0.08)" : "none",
      transition: "all 0.4s",
      padding: "0 2rem",
    }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
        <span style={{ fontFamily: "'Space Mono', monospace", color: "#00ff9d", fontSize: "1.1rem", letterSpacing: 2 }}>
          &lt;ABHINAV /&gt;
        </span>
        {/* Desktop */}
        <div style={{ display: "flex", gap: "2rem", alignItems: "center" }} className="desktop-nav">
          {NAV_LINKS.map(l => (
            <button key={l} onClick={() => scrollTo(l)}
              style={{
                background: "none", border: "none", cursor: "pointer",
                color: active === l ? "#00ff9d" : "rgba(255,255,255,0.55)",
                fontFamily: "'Space Mono', monospace", fontSize: "0.82rem",
                letterSpacing: 1, transition: "color 0.2s",
                textTransform: "uppercase",
              }}
            >{l}</button>
          ))}
        </div>
        {/* Mobile hamburger */}
        <button onClick={() => setMenuOpen(m => !m)}
          style={{ background: "none", border: "none", color: "#00ff9d", fontSize: "1.5rem", cursor: "pointer", display: "none" }}
          className="mobile-menu-btn"
        >☰</button>
      </div>
      {menuOpen && (
        <div style={{ background: "rgba(5,8,15,0.97)", padding: "1rem 2rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
          {NAV_LINKS.map(l => (
            <button key={l} onClick={() => scrollTo(l)}
              style={{ background: "none", border: "none", cursor: "pointer", color: "#fff", fontFamily: "'Space Mono', monospace", fontSize: "0.9rem", textAlign: "left" }}
            >{l}</button>
          ))}
        </div>
      )}
    </nav>
  );
}

function HeroSection() {
  return (
    <section id="home" style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      position: "relative", overflow: "hidden",
      padding: "100px 2rem 60px",
    }}>
      {/* Animated grid background */}
      <div style={{
        position: "absolute", inset: 0, zIndex: 0,
        backgroundImage: `
          linear-gradient(rgba(0,255,157,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0,255,157,0.04) 1px, transparent 1px)
        `,
        backgroundSize: "60px 60px",
      }} />
      {/* Glow orbs */}
      <div style={{ position: "absolute", top: "15%", left: "10%", width: 400, height: 400, background: "radial-gradient(circle, rgba(0,255,157,0.08) 0%, transparent 70%)", borderRadius: "50%", filter: "blur(40px)", zIndex: 0 }} />
      <div style={{ position: "absolute", bottom: "20%", right: "8%", width: 350, height: 350, background: "radial-gradient(circle, rgba(0,200,255,0.07) 0%, transparent 70%)", borderRadius: "50%", filter: "blur(40px)", zIndex: 0 }} />

      <div style={{ position: "relative", zIndex: 1, maxWidth: 800, textAlign: "center" }}>
        <div style={{ fontFamily: "'Space Mono', monospace", color: "#00ff9d", fontSize: "0.85rem", letterSpacing: 4, marginBottom: "1.5rem", opacity: 0.7 }}>
          &gt; HELLO, WORLD_
        </div>

        <h1 style={{
          fontFamily: "'Syne', sans-serif",
          fontSize: "clamp(2.8rem, 7vw, 5.5rem)",
          fontWeight: 800, lineHeight: 1.05,
          background: "linear-gradient(135deg, #ffffff 40%, rgba(255,255,255,0.5))",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          marginBottom: "0.5rem",
        }}>
          Kadambari<br />Abhinav Sri Amal
        </h1>

        <div style={{ fontSize: "clamp(1rem, 2.5vw, 1.4rem)", marginBottom: "2rem", fontFamily: "'Space Mono', monospace", minHeight: 40 }}>
          <TypeWriter texts={["Software Engineer", "AI & ML Engineer", "Python Backend Dev", "Problem Solver"]} />
        </div>

        <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "1.05rem", lineHeight: 1.8, maxWidth: 560, margin: "0 auto 3rem", fontFamily: "'DM Sans', sans-serif" }}>
          B.Tech CSE (AI & ML) graduate building intelligent backend systems at the intersection of software engineering and artificial intelligence.
        </p>

        <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
          {[
            { label: "GitHub", href: "https://github.com", icon: "⌥" },
            { label: "LinkedIn", href: "https://linkedin.com", icon: "in" },
            { label: "Resume", href: "#", icon: "↓" },
          ].map(btn => (
            <a key={btn.label} href={btn.href} target="_blank" rel="noopener noreferrer"
              style={{
                display: "inline-flex", alignItems: "center", gap: "0.5rem",
                padding: "0.75rem 1.75rem",
                border: btn.label === "GitHub" ? "1px solid #00ff9d" : "1px solid rgba(255,255,255,0.15)",
                borderRadius: 4,
                color: btn.label === "GitHub" ? "#00ff9d" : "rgba(255,255,255,0.7)",
                background: btn.label === "GitHub" ? "rgba(0,255,157,0.07)" : "transparent",
                fontFamily: "'Space Mono', monospace", fontSize: "0.82rem",
                textDecoration: "none", letterSpacing: 1, transition: "all 0.2s",
              }}
            >
              <span>{btn.icon}</span> {btn.label}
            </a>
          ))}
        </div>

        <div style={{ marginTop: "5rem", display: "flex", justifyContent: "center", gap: "3rem", flexWrap: "wrap" }}>
          {[["6+", "Months Work Exp"], ["20+", "SQL Queries Optimized"], ["10+", "Bugs Resolved"], ["3", "Projects Built"]].map(([num, label]) => (
            <div key={label} style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "'Syne', sans-serif", fontSize: "2rem", fontWeight: 700, color: "#00ff9d" }}>{num}</div>
              <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.75rem", fontFamily: "'Space Mono', monospace", letterSpacing: 1 }}>{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" style={{ padding: "100px 2rem", maxWidth: 1100, margin: "0 auto" }}>
      <SectionLabel label="001 — ABOUT" />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center" }}>
        <div>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, lineHeight: 1.15, marginBottom: "1.5rem" }}>
            Engineering Intelligence,<br /><span style={{ color: "#00ff9d" }}>One Line at a Time.</span>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.6)", lineHeight: 1.9, marginBottom: "1rem", fontFamily: "'DM Sans', sans-serif", fontSize: "1rem" }}>
            I'm a Computer Science graduate specializing in AI & Machine Learning from Gitam University, Visakhapatnam. My work lives at the intersection of backend engineering and intelligent systems — building things that actually work at scale.
          </p>
          <p style={{ color: "rgba(255,255,255,0.6)", lineHeight: 1.9, fontFamily: "'DM Sans', sans-serif", fontSize: "1rem" }}>
            From optimizing SQL query performance to building Python automation pipelines and training ML models, I bring both engineering rigor and a machine learning mindset to every project.
          </p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {[
            { label: "Education", value: "B.Tech CSE (AI & ML)", sub: "Gitam University • CGPA 7.16/10 • 2021–2025" },
            { label: "Certification", value: "ML with Python", sub: "MIT IDSS • 2026" },
            { label: "Location", value: "Visakhapatnam → Bangalore", sub: "Open to Relocate" },
            { label: "Focus", value: "Backend + AI/ML", sub: "Python • SQL • Machine Learning" },
          ].map(item => (
            <div key={item.label} style={{
              padding: "1.25rem 1.5rem",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: 8,
              background: "rgba(255,255,255,0.02)",
              display: "flex", flexDirection: "column", gap: 4
            }}>
              <div style={{ color: "#00ff9d", fontFamily: "'Space Mono', monospace", fontSize: "0.72rem", letterSpacing: 2 }}>{item.label.toUpperCase()}</div>
              <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "1rem" }}>{item.value}</div>
              <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.82rem", fontFamily: "'DM Sans', sans-serif" }}>{item.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ExperienceSection() {
  return (
    <section id="experience" style={{ padding: "100px 2rem", background: "rgba(0,255,157,0.02)" }}>
      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        <SectionLabel label="002 — EXPERIENCE" />
        <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)", fontWeight: 800, marginBottom: "3rem" }}>
          Where I've <span style={{ color: "#00ff9d" }}>Worked</span>
        </h2>
        <div style={{ position: "relative" }}>
          <div style={{ position: "absolute", left: 16, top: 0, bottom: 0, width: 1, background: "rgba(0,255,157,0.2)" }} />
          <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>
            {EXPERIENCE.map((exp, i) => (
              <div key={i} style={{ paddingLeft: "3rem", position: "relative" }}>
                <div style={{
                  position: "absolute", left: 8, top: 6, width: 18, height: 18,
                  borderRadius: "50%", border: `2px solid ${exp.color}`,
                  background: "rgba(5,8,15,1)", zIndex: 1,
                  boxShadow: `0 0 12px ${exp.color}44`
                }} />
                <div style={{
                  background: "rgba(255,255,255,0.025)",
                  border: `1px solid rgba(255,255,255,0.07)`,
                  borderRadius: 10, padding: "1.5rem",
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "0.5rem", marginBottom: "0.75rem" }}>
                    <div>
                      <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "1.1rem" }}>{exp.role}</div>
                      <div style={{ color: exp.color, fontFamily: "'Space Mono', monospace", fontSize: "0.82rem" }}>{exp.company}</div>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4 }}>
                      <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.75rem", color: "rgba(255,255,255,0.4)" }}>{exp.period}</span>
                      <span style={{ background: `${exp.color}22`, color: exp.color, padding: "2px 10px", borderRadius: 20, fontSize: "0.7rem", fontFamily: "'Space Mono', monospace" }}>{exp.type}</span>
                    </div>
                  </div>
                  <ul style={{ paddingLeft: "1.2rem", margin: 0, display: "flex", flexDirection: "column", gap: 6 }}>
                    {exp.points.map((p, j) => (
                      <li key={j} style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.9rem", fontFamily: "'DM Sans', sans-serif", lineHeight: 1.7 }}>{p}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  return (
    <section id="projects" style={{ padding: "100px 2rem" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionLabel label="003 — PROJECTS" />
        <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)", fontWeight: 800, marginBottom: "3rem" }}>
          Things I've <span style={{ color: "#00ff9d" }}>Built</span>
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem" }}>
          {PROJECTS.map((p, i) => (
            <div key={i} style={{
              background: "rgba(255,255,255,0.025)",
              border: `1px solid rgba(255,255,255,0.07)`,
              borderRadius: 12, padding: "2rem",
              transition: "transform 0.3s, border-color 0.3s, box-shadow 0.3s",
              cursor: "pointer",
              position: "relative", overflow: "hidden",
            }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = "translateY(-6px)";
                e.currentTarget.style.borderColor = p.color + "44";
                e.currentTarget.style.boxShadow = `0 20px 60px ${p.color}15`;
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <div style={{
                position: "absolute", top: 0, right: 0, width: 120, height: 120,
                background: `radial-gradient(circle, ${p.color}12 0%, transparent 70%)`,
                borderRadius: "50%", transform: "translate(20%, -30%)"
              }} />
              <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>{p.icon}</div>
              <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "1.2rem", marginBottom: "0.75rem" }}>{p.title}</h3>
              <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.9rem", lineHeight: 1.7, fontFamily: "'DM Sans', sans-serif", marginBottom: "1.5rem" }}>{p.desc}</p>
              <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                {p.stack.map(s => (
                  <span key={s} style={{
                    padding: "3px 12px", borderRadius: 20,
                    background: `${p.color}18`, color: p.color,
                    fontFamily: "'Space Mono', monospace", fontSize: "0.72rem", letterSpacing: 0.5
                  }}>{s}</span>
                ))}
              </div>
              <div style={{ marginTop: "1.5rem", display: "flex", gap: "1rem" }}>
                <a href="#" style={{ color: p.color, fontFamily: "'Space Mono', monospace", fontSize: "0.78rem", textDecoration: "none", display: "flex", alignItems: "center", gap: "0.35rem" }}>
                  ⌥ GitHub →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillsSection() {
  return (
    <section id="skills" style={{ padding: "100px 2rem", background: "rgba(0,200,255,0.02)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionLabel label="004 — SKILLS" />
        <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)", fontWeight: 800, marginBottom: "3rem" }}>
          My <span style={{ color: "#00ff9d" }}>Tech Stack</span>
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.25rem" }}>
          {SKILLS.map((sk, i) => (
            <div key={i} style={{
              background: "rgba(255,255,255,0.025)",
              border: `1px solid rgba(255,255,255,0.07)`,
              borderRadius: 10, padding: "1.5rem",
            }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.72rem", letterSpacing: 2, color: sk.color, marginBottom: "1rem" }}>
                {sk.cat.toUpperCase()}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                {sk.items.map(item => (
                  <span key={item} style={{
                    padding: "5px 14px", borderRadius: 6,
                    background: `${sk.color}12`,
                    border: `1px solid ${sk.color}30`,
                    color: "rgba(255,255,255,0.8)",
                    fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem",
                  }}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Cert card */}
        <div style={{
          marginTop: "2rem",
          background: "linear-gradient(135deg, rgba(0,255,157,0.06), rgba(0,200,255,0.04))",
          border: "1px solid rgba(0,255,157,0.2)",
          borderRadius: 12, padding: "2rem",
          display: "flex", alignItems: "center", gap: "2rem", flexWrap: "wrap"
        }}>
          <div style={{ fontSize: "3rem" }}>🏆</div>
          <div>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.72rem", letterSpacing: 2, color: "#00ff9d", marginBottom: "0.5rem" }}>CERTIFICATION</div>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "1.2rem" }}>Machine Learning with Python</div>
            <div style={{ color: "rgba(255,255,255,0.5)", fontFamily: "'DM Sans', sans-serif", marginTop: "0.25rem" }}>MIT Institute for Data, Systems & Society (IDSS) • 2026</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  return (
    <section id="contact" style={{ padding: "100px 2rem 60px" }}>
      <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center" }}>
        <SectionLabel label="005 — CONTACT" />
        <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)", fontWeight: 800, marginBottom: "1rem" }}>
          Let's <span style={{ color: "#00ff9d" }}>Connect</span>
        </h2>
        <p style={{ color: "rgba(255,255,255,0.5)", fontFamily: "'DM Sans', sans-serif", marginBottom: "3rem", lineHeight: 1.8 }}>
          Open to full-time roles in backend engineering and AI/ML. Whether it's a job opportunity, collaboration, or just a hello — my inbox is always open.
        </p>

        <div style={{ display: "flex", justifyContent: "center", gap: "1.5rem", marginBottom: "3rem", flexWrap: "wrap" }}>
          {[
            { icon: "📧", label: "Email", href: "mailto:abhinavsri200419@gmail.com", val: "abhinavsri200419@gmail.com" },
            { icon: "⌥", label: "GitHub", href: "https://github.com", val: "github.com/abhinav" },
            { icon: "in", label: "LinkedIn", href: "https://linkedin.com", val: "linkedin.com/in/abhinav" },
          ].map(c => (
            <a key={c.label} href={c.href} target="_blank" rel="noopener noreferrer"
              style={{
                display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem",
                padding: "1.25rem 1.75rem", borderRadius: 10,
                border: "1px solid rgba(255,255,255,0.07)",
                background: "rgba(255,255,255,0.02)",
                color: "rgba(255,255,255,0.8)", textDecoration: "none",
                transition: "all 0.2s",
                minWidth: 160,
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "#00ff9d44"; e.currentTarget.style.background = "rgba(0,255,157,0.05)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"; e.currentTarget.style.background = "rgba(255,255,255,0.02)"; }}
            >
              <span style={{ fontSize: "1.5rem" }}>{c.icon}</span>
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.72rem", color: "#00ff9d", letterSpacing: 1 }}>{c.label.toUpperCase()}</span>
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", color: "rgba(255,255,255,0.4)" }}>{c.val}</span>
            </a>
          ))}
        </div>

        {/* Contact form */}
        {!sent ? (
          <div style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 12, padding: "2rem", textAlign: "left" }}>
            <div style={{ display: "flex", gap: "1rem", marginBottom: "1rem", flexWrap: "wrap" }}>
              {[["name", "Name"], ["email", "Email"]].map(([field, ph]) => (
                <input key={field} placeholder={ph} value={form[field]}
                  onChange={e => setForm(f => ({ ...f, [field]: e.target.value }))}
                  style={{
                    flex: 1, minWidth: 180, padding: "0.85rem 1rem",
                    background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: 6, color: "#fff", fontFamily: "'DM Sans', sans-serif",
                    fontSize: "0.9rem", outline: "none",
                  }}
                />
              ))}
            </div>
            <textarea placeholder="Message" rows={5} value={form.message}
              onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
              style={{
                width: "100%", padding: "0.85rem 1rem", marginBottom: "1rem",
                background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 6, color: "#fff", fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.9rem", outline: "none", resize: "vertical", boxSizing: "border-box"
              }}
            />
            <button onClick={() => setSent(true)}
              style={{
                width: "100%", padding: "0.9rem",
                background: "linear-gradient(135deg, #00ff9d, #00c8ff)",
                border: "none", borderRadius: 6, color: "#05080f",
                fontFamily: "'Space Mono', monospace", fontWeight: 700,
                fontSize: "0.88rem", letterSpacing: 1, cursor: "pointer", transition: "opacity 0.2s"
              }}
              onMouseEnter={e => e.currentTarget.style.opacity = "0.85"}
              onMouseLeave={e => e.currentTarget.style.opacity = "1"}
            >SEND MESSAGE →</button>
          </div>
        ) : (
          <div style={{ padding: "2rem", background: "rgba(0,255,157,0.08)", border: "1px solid rgba(0,255,157,0.3)", borderRadius: 12, color: "#00ff9d", fontFamily: "'Space Mono', monospace" }}>
            ✓ Message sent! I'll get back to you soon.
          </div>
        )}
      </div>
    </section>
  );
}

function SectionLabel({ label }) {
  return (
    <div style={{ fontFamily: "'Space Mono', monospace", color: "rgba(0,255,157,0.5)", fontSize: "0.72rem", letterSpacing: 4, marginBottom: "1.25rem" }}>
      {label}
    </div>
  );
}

function Footer() {
  return (
    <footer style={{ borderTop: "1px solid rgba(255,255,255,0.06)", padding: "2rem", textAlign: "center" }}>
      <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.75rem", color: "rgba(255,255,255,0.2)", letterSpacing: 1 }}>
        © 2026 Kadambari Abhinav Sri Amal — Built with React &amp; ❤️
      </div>
    </footer>
  );
}

export default function Portfolio() {
  const [active, setActive] = useState("Home");

  useEffect(() => {
    // Load fonts
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Syne:wght@400;600;700;800&family=DM+Sans:wght@400;500;600&display=swap";
    document.head.appendChild(link);

    const style = document.createElement("style");
    style.textContent = `
      * { margin: 0; padding: 0; box-sizing: border-box; }
      body { background: #05080f; color: #ffffff; overflow-x: hidden; }
      @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
      @media (max-width: 768px) {
        .desktop-nav { display: none !important; }
        .mobile-menu-btn { display: block !important; }
        section > div, section { padding-left: 1.25rem !important; padding-right: 1.25rem !important; }
      }
      ::-webkit-scrollbar { width: 4px; }
      ::-webkit-scrollbar-track { background: #05080f; }
      ::-webkit-scrollbar-thumb { background: #00ff9d44; border-radius: 2px; }
    `;
    document.head.appendChild(style);
    return () => { document.head.removeChild(link); document.head.removeChild(style); };
  }, []);

  // Track active section on scroll
  useEffect(() => {
    const onScroll = () => {
      for (const l of [...NAV_LINKS].reverse()) {
        const el = document.getElementById(l.toLowerCase());
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActive(l);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div style={{ background: "#05080f", minHeight: "100vh", color: "#fff" }}>
      <NavBar active={active} setActive={setActive} />
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <ProjectsSection />
      <SkillsSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
