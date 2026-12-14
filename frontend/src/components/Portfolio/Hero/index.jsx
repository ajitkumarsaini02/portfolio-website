import React from "react";
import { motion, AnimatePresence } from "framer-motion";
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
import { usePortfolio } from "../../../context/PortfolioContext";
import { useLiveStats } from "../../../context/LiveStatsContext";
import { useTypewriter } from "./useTypewriter";

const Hero = () => {
  const { portfolio } = usePortfolio();
  const { stats } = useLiveStats();
  const { personalInfo } = portfolio;
  const { activeRole } = useTypewriter();

  const socials = [
    { label: "GitHub", href: personalInfo.socials?.github, icon: Github },
    { label: "LinkedIn", href: personalInfo.socials?.linkedin, icon: Linkedin },
    { label: "LeetCode", href: personalInfo.socials?.leetcode, icon: Code2 },
    { label: "CodeChef", href: personalInfo.socials?.codechef, icon: Crown },
    {
      label: "Codeforces",
      href: personalInfo.socials?.codeforces,
      icon: Terminal,
    },
    {
      label: "GeeksforGeeks",
      href: personalInfo.socials?.geeksforgeeks,
      icon: BookMarked,
    },
    {
      label: "Email",
      href: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(personalInfo.email)}&su=Portfolio+Inquiry`,
      icon: Mail,
    },
  ].filter((s) => s.href);

  const scrollTo = (e, id) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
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
              Hi, I&rsquo;m Ajit,
              <span className="mp-hero-role-rotator">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={activeRole}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="mp-hero-role-serif"
                  >
                    {activeRole}
                  </motion.span>
                </AnimatePresence>
              </span>
            </h1>

            <p className="mp-hero-subtitle">
              I&rsquo;m a pre-final (3rd year) Computer Science undergraduate
              passionate about building full-stack applications, solving complex
              problems ({totalSolved}+ DSA solved) and exploring creative
              technology.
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

            <div className="mp-social-row">
              {socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mp-social-btn"
                  aria-label={label}
                >
                  <Icon size={16} />
                  <span className="mp-social-label">{label}</span>
                </a>
              ))}
            </div>

            <div className="mp-hero-footer-meta">
              <div>
                <span>LOCATION</span>
                <strong>Ghaziabad, India</strong>
              </div>
              <div>
                <span>EDUCATION</span>
                <strong>B.Tech CSE &middot; ABES Engineering College</strong>
              </div>
              <div>
                <span>STATUS</span>
                <strong>Pre-final (3rd Year) Undergraduate</strong>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
