import React, { useState, useEffect } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { Menu, X, Moon, Sun, RefreshCw, ArrowUpRight, Search } from "lucide-react";
import { usePortfolio } from "../../context/PortfolioContext";
import { useLiveStats } from "../../context/LiveStatsContext";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "certifications", label: "Certs" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" },
];

const SCROLL_SECTIONS = [
  "hero",
  "about",
  "services",
  "projects",
  "experience",
  "certifications",
  "workflow",
  "faq",
  "contact",
];

const THEME_META = {
  dark: { label: "Dark", icon: Moon },
  light: { label: "Light", icon: Sun },
};

const MinimalNavbar = ({ bgTheme = "dark", onCycleTheme }) => {
  const { portfolio } = usePortfolio();
  const { loading: statsLoading, refreshStats } = useLiveStats();
  const { personalInfo } = portfolio;
  const [active, setActive] = useState("hero");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [jumpOpen, setJumpOpen] = useState(false);
  const [jumpQuery, setJumpQuery] = useState("");
  const ThemeIcon = (THEME_META[bgTheme] || THEME_META.dark).icon;
  const themeLabel = (THEME_META[bgTheme] || THEME_META.dark).label;

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const scrollPos = window.scrollY + 240;
      for (const sectionId of SCROLL_SECTIONS) {
        const el = document.getElementById(sectionId);
        if (el && scrollPos >= el.offsetTop && scrollPos < el.offsetTop + el.offsetHeight) {
          setActive(sectionId === "services" ? "about" : sectionId === "workflow" ? "certifications" : sectionId);
          const targetPath = sectionId === "hero" ? "/" : `/${sectionId}`;
          if (window.location.pathname !== targetPath) {
            window.history.replaceState(null, "", targetPath);
          }
          break;
        }
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setJumpOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setJumpOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const navigateToSection = (id) => {
    setMobileOpen(false);
    setJumpOpen(false);
    setJumpQuery("");
    setActive(id);
    const targetPath = id === "hero" ? "/" : `/${id}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, "", targetPath);
    }
    if (id === "hero") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleClick = (e, id) => {
    e.preventDefault();
    navigateToSection(id);
  };

  const jumpOptions = [
    { label: "Home / Hero", action: () => navigateToSection("hero") },
    { label: "About & Tech Stack", action: () => navigateToSection("about") },
    { label: "Services", action: () => navigateToSection("services") },
    { label: "Projects", action: () => navigateToSection("projects") },
    { label: "Experience & Education", action: () => navigateToSection("experience") },
    { label: "Certifications", action: () => navigateToSection("certifications") },
    { label: "Workflow & Process", action: () => navigateToSection("workflow") },
    { label: "FAQ", action: () => navigateToSection("faq") },
    { label: "Contact", action: () => navigateToSection("contact") },
    {
      label: `Switch Theme (${bgTheme === "dark" ? "Light" : "Dark"})`,
      action: () => {
        onCycleTheme?.();
        setJumpOpen(false);
      },
    },
    {
      label: "Refresh Live Stats",
      action: () => {
        refreshStats();
        setJumpOpen(false);
      },
    },
    {
      label: "Open Resume PDF",
      action: () => {
        window.open(personalInfo.resumePath, "_blank", "noopener,noreferrer");
        setJumpOpen(false);
      },
    },
  ].filter((item) => item.label.toLowerCase().includes(jumpQuery.toLowerCase()));

  return (
    <>
      <motion.div className="mp-scroll-progress" style={{ scaleX }} />
      <header className={`mp-nav-wrapper ${scrolled ? "scrolled" : ""}`}>
        <nav className="mp-nav" aria-label="Primary navigation">
          <a
            href="/"
            className="mp-nav-brand"
            onClick={(e) => handleClick(e, "hero")}
            aria-label={personalInfo.name}
          >
            <span className="mp-nav-brand-arrow">&gt;</span>
            <span>ajit.dev</span>
          </a>

          <ul className="mp-nav-links">
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`/${item.id}`}
                    className={`mp-nav-link ${isActive ? "active" : ""}`}
                    onClick={(e) => handleClick(e, item.id)}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="mpActiveNavPill"
                        className="mp-nav-active-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="mp-nav-right">
            <button
              type="button"
              className="mp-jump-btn"
              onClick={() => setJumpOpen(true)}
              title="Quick Jump (Ctrl+K)"
            >
              <span>Jump</span>
              <span className="mp-jump-kbd">⌘K</span>
            </button>

            <button
              type="button"
              className="mp-theme-btn"
              onClick={refreshStats}
              disabled={statsLoading}
              title={statsLoading ? "Syncing stats..." : "Refresh Live Stats"}
              aria-label="Refresh Live Stats"
            >
              <RefreshCw size={13} className={statsLoading ? "mp-spin" : ""} />
            </button>

            <button
              type="button"
              className="mp-theme-btn"
              onClick={onCycleTheme}
              title={`Theme: ${themeLabel} (click to switch)`}
              aria-label={`Switch background theme (current: ${themeLabel})`}
            >
              <ThemeIcon size={13} />
            </button>

            <a
              href={personalInfo.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="mp-nav-resume"
              onClick={() => {
                fetch(`${API_BASE}/api/analytics/resume`, {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ source: "navbar" }),
                }).catch(() => {});
              }}
            >
              <span>Resume</span>
              <ArrowUpRight size={13} />
            </a>

            <button
              type="button"
              className="mp-mobile-toggle"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </nav>

        {mobileOpen && (
          <div className="mp-mobile-menu">
            <a
              href="/"
              className={active === "hero" ? "active" : ""}
              onClick={(e) => handleClick(e, "hero")}
            >
              Home
            </a>
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`/${item.id}`}
                className={active === item.id ? "active" : ""}
                onClick={(e) => handleClick(e, item.id)}
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </header>

      <AnimatePresence>
        {jumpOpen && (
          <motion.div
            className="mp-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setJumpOpen(false)}
          >
            <motion.div
              className="mp-jump-modal"
              initial={{ opacity: 0, scale: 0.96, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -10 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div style={{ position: "relative" }}>
                <Search
                  size={15}
                  style={{
                    position: "absolute",
                    left: "12px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "var(--mp-text-muted)",
                  }}
                />
                <input
                  type="text"
                  value={jumpQuery}
                  onChange={(e) => setJumpQuery(e.target.value)}
                  placeholder="Jump to section or action..."
                  className="mp-input"
                  style={{ paddingLeft: "36px" }}
                  autoFocus
                />
              </div>
              <div className="mp-jump-list" style={{ maxHeight: "320px", overflowY: "auto" }}>
                {jumpOptions.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    className="mp-jump-item"
                    onClick={item.action}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight size={14} style={{ color: "var(--mp-accent)" }} />
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default MinimalNavbar;
