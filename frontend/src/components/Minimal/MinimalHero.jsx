import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Code2,
  Crown,
  Terminal,
  BookMarked,
  Mail,
  ArrowDown,
  ArrowUpRight,
} from "lucide-react";
import { usePortfolio } from "../../context/PortfolioContext";
import { useLiveStats } from "../../context/LiveStatsContext";

const ROLES = [
  "DSA & Competitive Programmer",
  "Full-Stack MERN Developer",
  "React.js & Spring Boot Engineer",
  "Open Source Contributor (GSSoC)",
];

const MinimalHero = () => {
  const { portfolio } = usePortfolio();
  const { stats } = useLiveStats();
  const { personalInfo } = portfolio;

  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = ROLES[roleIndex];
    let timeout;

    if (!deleting && typedText.length < current.length) {
      timeout = setTimeout(() => {
        setTypedText(current.slice(0, typedText.length + 1));
      }, 55);
    } else if (!deleting && typedText.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1600);
    } else if (deleting && typedText.length > 0) {
      timeout = setTimeout(() => {
        setTypedText(current.slice(0, typedText.length - 1));
      }, 32);
    } else {
      setDeleting(false);
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }

    return () => clearTimeout(timeout);
  }, [typedText, deleting, roleIndex]);

  const socials = [
    { label: "GitHub", href: personalInfo.socials?.github, icon: Github },
    { label: "LinkedIn", href: personalInfo.socials?.linkedin, icon: Linkedin },
    { label: "LeetCode", href: personalInfo.socials?.leetcode, icon: Code2 },
    { label: "CodeChef", href: personalInfo.socials?.codechef, icon: Crown },
    { label: "Codeforces", href: personalInfo.socials?.codeforces, icon: Terminal },
    { label: "GeeksforGeeks", href: personalInfo.socials?.geeksforgeeks, icon: BookMarked },
    { label: "Email", href: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(personalInfo.email)}&su=Portfolio+Inquiry`, icon: Mail },
  ].filter((s) => s.href);

  const scrollTo = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const totalSolved = stats?.totalSolvedAll ?? 1608;

  return (
    <section id="hero" className="mp-hero">
      <div className="mp-hero-glow" aria-hidden="true" />

      <div className="mp-container">
        <motion.div
          className="mp-hero-split"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="mp-hero-left">
            <div className="mp-hero-kicker">
              <span className="mp-pulse-dot" aria-hidden="true" />
              <span>OPEN TO SWE INTERNSHIPS &amp; FULL-STACK ROLES / 2026</span>
            </div>

            <h1 className="mp-hero-title">
              Engineering
              <br />
              Scalable <span className="mp-hero-accent">Web Apps</span> &amp;
              <br />
              Algorithmic Systems<span className="mp-hero-dot">.</span>
            </h1>

            <div className="mp-hero-typewriter" aria-label={ROLES[roleIndex]}>
              <span>&gt; {typedText}</span>
              <span className="mp-cursor-blink" aria-hidden="true" />
            </div>

            <p className="mp-hero-subtitle">
              Pre-final (3rd year) Computer Science undergraduate building full-stack MERN applications and
              solving complex DSA problems ({totalSolved}+ solved across LeetCode,
              CodeChef, Codeforces &amp; GFG).
            </p>

            <div className="mp-hero-actions">
              <a
                href="/projects"
                onClick={(e) => scrollTo(e, "projects")}
                className="mp-hero-cta-primary"
              >
                <span>Explore my work</span>
                <ArrowDown size={15} />
              </a>
              <a
                href="/contact"
                onClick={(e) => scrollTo(e, "contact")}
                className="mp-hero-cta-secondary"
              >
                <span>Start a conversation</span>
                <ArrowUpRight size={15} />
              </a>
            </div>

            <div className="mp-hero-meta">
              GHAZIABAD, IN &nbsp;/&nbsp; REMOTE WORLDWIDE &nbsp;/&nbsp; UTC+5:30
            </div>

            <div className="mp-social-row">
              {socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mp-social-btn"
                  aria-label={label}
                  title={label}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div className="mp-portrait-card">
            <div className="mp-portrait-img-wrap">
              <img
                src={personalInfo.photoPath}
                alt={personalInfo.name}
                className="mp-portrait-img"
              />
            </div>
            <div className="mp-portrait-role">
              {personalInfo.name} / PRE-FINAL (3RD YR) B.TECH CSE ({personalInfo.cgpa})
            </div>
            <div className="mp-portrait-sub">
              ABES ENGINEERING COLLEGE • MERN &amp; DSA
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default MinimalHero;
