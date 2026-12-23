import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { FaBars, FaGithub, FaLinkedin, FaMoon, FaSun, FaTimes } from "react-icons/fa";
import "./App.css";

const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Skills & Projects" },
  { id: "education", label: "Education" },
  { id: "leadership", label: "Leadership & Involvement" },
  { id: "certificates", label: "Certificates" },
  { id: "contact", label: "Contact" },
];

const navIds = navItems.map((item) => item.id);

const projects = [
  {
    title: "FinTrack",
    description:
      "A personal finance tracker built with Django, helping users manage and monitor their personal finances.",
    skills: ["Django", "Python"],
    url: "https://github.com/anujaya204/FinTrack",
  },
  {
    title: "Hotel Grand ERP System",
    description:
      "A hotel management ERP system built with Node.js and Express, handling core hotel operations through a working prototype with database integration.",
    skills: ["Node.js", "Express"],
    url: "https://github.com/anujaya204/Hotel-Grand-ERP-System",
  },
];

const leadership = [
  {
    organization: "IEEE",
    roles: [
      {
        title: "Member",
        period: "August 2025 – Present",
        current: true,
        description: "Engaging with IEEE's global community of engineering students and professionals.",
      },
    ],
  },
  {
    organization: "IEEE Women in Engineering",
    roles: [
      {
        title: "Member",
        period: "August 2025 – Present",
        current: true,
        description: "Supporting initiatives that promote women's participation and growth in engineering fields.",
      },
    ],
  },
  {
    organization: "Association of Software Engineering – NSBM",
    location: "Homagama",
    roles: [
      {
        title: "Secretary Lead – Subcommittee 25",
        period: "July 2025 – March 2026",
        current: false,
        description: "Coordinated subcommittee activities and documentation for the association's ongoing initiatives.",
      },
      {
        title: "Member",
        period: "July 2025 – Present",
        current: true,
        description: "Represented software engineering students and contributed to society-led technical activities.",
      },
    ],
  },
  {
    organization: "NFORCE Club",
    location: "Homagama",
    roles: [
      {
        title: "Assistant Director of Event Management",
        period: "March 2026 – May 2026",
        current: false,
        description: "Helped plan and organize club events, coordinating logistics and team efforts.",
      },
      {
        title: "Member",
        period: "July 2025 – September 2026",
        current: true,
        description: "Active member contributing to club activities and events at NSBM.",
      },
    ],
  },
];

const certificates = [
  { title: "Exploring Networking with Cisco Packet Tracer", issuer: "Cisco" },
  { title: "Introduction to DevOps and Site Reliability Engineering (LFS162)", issuer: "The Linux Foundation" },
  { title: "Orchestrate September 2026", issuer: "HackerRank" },
  { title: "Getting Started with Cisco Packet Tracer", issuer: "Cisco" },
];

function useTheme() {
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "light");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  return [theme, setTheme];
}

function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const onScroll = () => {
      const probe = window.innerHeight * 0.35;
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= probe) current = id;
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [ids]);

  return active;
}

const revealVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

function Section({ id, className = "", children }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      id={id}
      className={`section ${className}`}
      initial={reduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={revealVariants}
    >
      {children}
    </motion.section>
  );
}

function SectionHeading({ children }) {
  return <h2 className="section-heading">{children}</h2>;
}

function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === "dark";
  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={onToggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {isDark ? <FaSun aria-hidden="true" /> : <FaMoon aria-hidden="true" />}
      <span>{isDark ? "Dark" : "Light"}</span>
    </button>
  );
}

function App() {
  const [theme, setTheme] = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const activeId = useActiveSection(navIds);
  const reduceMotion = useReducedMotion();

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="portfolio">
      <header className="navbar">
        <div className="container navbar-inner">
          <a href="#home" className="logo" onClick={closeMenu}>
            <span className="logo-mark">&lt;/&gt;</span>
            <span>Tharindi Anuththara</span>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link ${activeId === item.id ? "is-active" : ""}`}
                aria-current={activeId === item.id ? "true" : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="navbar-actions">
            <a
              href="https://github.com/anujaya204"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
              className="icon-link"
            >
              <FaGithub aria-hidden="true" />
            </a>
            <a
              href="https://www.linkedin.com/in/tharindi-anuththara-b4b98936b/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className="icon-link"
            >
              <FaLinkedin aria-hidden="true" />
            </a>

            <ThemeToggle theme={theme} onToggle={() => setTheme(theme === "dark" ? "light" : "dark")} />

            <button
              type="button"
              className="menu-button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="mobile-menu">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={closeMenu}
                className={activeId === item.id ? "is-active" : ""}
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </header>

      <main>
        <section id="home" className="hero">
          <div className="hero-orb hero-orb-one" aria-hidden="true" />
          <div className="hero-orb hero-orb-two" aria-hidden="true" />

          <motion.div
            className="container hero-grid"
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="hero-content">
              <p className="terminal-text">&gt; Hi, I'm</p>
              <h1>
                Tharindi <span>Anuththara</span>
              </h1>
              <h2>Software Engineering Undergraduate</h2>
              <p className="hero-description">
                I'm a third-year Software Engineering undergraduate at NSBM Green University, turning ideas into working
                software from planning a system's structure to building and shipping the final product.
              </p>
              <div className="hero-buttons">
                <a href="#projects" className="button button-primary">
                  View My Projects
                </a>
                <a href="#contact" className="button button-outline">
                  Contact Me
                </a>
              </div>
            </div>

            <div className="hero-photo">
              <img src="/profile/profile.png" alt="Tharindi Anuththara" width="320" height="320" />
              <span className="hero-badge">Software Engineer</span>
            </div>
          </motion.div>
        </section>

        <Section id="about" className="about">
          <motion.div
            className="about-bg"
            aria-hidden="true"
            initial={reduceMotion ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            <img src="/backgrounds/about-bg.png" alt="" />
          </motion.div>

          <div className="container about-content">
            <SectionHeading>About Me</SectionHeading>
            <p>
              I'm Tharindi Anuththara, a third-year Software Engineering undergraduate at NSBM Green University, Sri
              Lanka. I enjoy turning ideas into working software, from planning how a system should be structured to
              building and testing the final product.
            </p>
            <p>
              My recent projects reflect this. I built FinTrack, a personal finance tracker using Django, and developed
              a hotel management ERP system to handle real-world business operations. Working on these taught me how to
              think beyond just writing code and understanding data flow, structuring a project cleanly, and making
              decisions that hold up as an application grows.
            </p>
            <p>
              Beyond coursework, I'm actively involved in NSBM's Association of Software Engineering and IEEE, where
              I've taken on organizational and leadership roles alongside my studies and experience that's shaped how I
              communicate, collaborate, and manage responsibility within a team.
            </p>
            <p>
              I'm currently focused on strengthening my foundation across the full development lifecycle, and I'm
              looking for opportunities where I can apply what I've learned, contribute meaningfully to real projects,
              and keep growing as an engineer.
            </p>
          </div>
        </Section>

        <Section id="projects" className="container">
          <SectionHeading>Skills &amp; Projects</SectionHeading>

          <div className="project-grid">
            {projects.map((project) => (
              <article className="card project-card" key={project.title}>
                <span className="tag">Personal Project</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <p className="project-skills">
                  <strong>Skills:</strong> {project.skills.join(" · ")}
                </p>
                <a href={project.url} target="_blank" rel="noopener noreferrer" className="text-link">
                  View on GitHub <span aria-hidden="true">→</span>
                </a>
              </article>
            ))}
          </div>
        </Section>

        <Section id="education" className="container">
          <SectionHeading>Education</SectionHeading>

          <article className="card education-card">
            <span className="tag tag-strong">Current</span>
            <h3>NSBM Green University</h3>
            <p className="education-degree">BSc (Hons) Software Engineering</p>
            <p className="muted">3rd Year Undergraduate</p>
          </article>
        </Section>

        <Section id="leadership" className="container">
          <SectionHeading>Leadership &amp; Involvement</SectionHeading>

          <div className="timeline">
            {leadership.map((org) => (
              <div className="timeline-item" key={org.organization}>
                <div className="timeline-heading">
                  <h3>{org.organization}</h3>
                  {org.location && <span className="location">{org.location}</span>}
                </div>

                {org.roles.map((role) => (
                  <div className="timeline-role" key={`${org.organization}-${role.title}`}>
                    <span className={`dot ${role.current ? "dot-filled" : ""}`} aria-hidden="true" />
                    <div>
                      <h4>
                        {role.title}
                        {role.current && <span className="tag tag-small">Current</span>}
                      </h4>
                      <p className="muted">{role.period}</p>
                      <p className="role-description">{role.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </Section>

        <Section id="certificates" className="container">
          <SectionHeading>Certificates</SectionHeading>

          <ul className="certificate-list">
            {certificates.map((cert) => (
              <li className="certificate-row" key={cert.title}>
                <span className="tag tag-small">Certificate</span>
                <span className="certificate-title">{cert.title}</span>
                <span className="certificate-issuer">{cert.issuer}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="contact" className="container">
          <SectionHeading>Let's Connect</SectionHeading>
          <p className="contact-intro">
            I'm always open to connecting, discussing software projects, internship opportunities, and learning
            experiences.
          </p>

          <div className="contact-grid">
            <a className="card contact-card" href="mailto:anuththara.dev88@gmail.com">
              <span className="contact-label">Email</span>
              <span>anuththara.dev88@gmail.com</span>
            </a>
            <a
              className="card contact-card"
              href="https://github.com/anujaya204"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-label">GitHub</span>
              <span>github.com/anujaya204</span>
            </a>
            <a
              className="card contact-card"
              href="https://www.linkedin.com/in/tharindi-anuththara-b4b98936b/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-label">LinkedIn</span>
              <span>Tharindi Anuththara</span>
            </a>
          </div>
        </Section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <p>© 2026 Tharindi Anuththara</p>
          <p className="footer-code">&lt;/&gt; Software Engineering</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
