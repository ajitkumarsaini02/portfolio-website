import React, { useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Menu, X, RefreshCw, ArrowUpRight } from "lucide-react";
import { usePortfolio } from "../../../context/PortfolioContext";
import { useLiveStats } from "../../../context/LiveStatsContext";
import { API_BASE, NAV_ITEMS, THEME_META, getJumpOptions } from "./navConfig";
import { useNavbarEffects } from "./useNavbarEffects";
import NavJumpModal from "./NavJumpModal";

const Navbar = ({ bgTheme = "dark", onCycleTheme }) => {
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

  useNavbarEffects({ setScrolled, setActive, setJumpOpen });

  const navigateToSection = (id) => {
    setMobileOpen(false);
    setJumpOpen(false);
    setJumpQuery("");
    setActive(id);
    const targetPath = id === "hero" ? "/" : `/${id}`;
    if (window.location.pathname !== targetPath)
      window.history.pushState({}, "", targetPath);
    if (id === "hero") return window.scrollTo({ top: 0, behavior: "smooth" });
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleClick = (e, id) => {
    e.preventDefault();
    navigateToSection(id);
  };

  const jumpOptions = getJumpOptions({
    navigateToSection,
    bgTheme,
    onCycleTheme,
    refreshStats,
    resumePath: personalInfo.resumePath,
    setJumpOpen,
  }).filter((item) =>
    item.label.toLowerCase().includes(jumpQuery.toLowerCase()),
  );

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
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`/${item.id}`}
                  className={`mp-nav-link ${active === item.id ? "active" : ""}`}
                  onClick={(e) => handleClick(e, item.id)}
                >
                  {active === item.id && (
                    <motion.span
                      layoutId="mpActiveNavPill"
                      className="mp-nav-active-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                    />
                  )}
                  {item.label}
                </a>
              </li>
            ))}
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
              onClick={() =>
                fetch(`${API_BASE}/api/analytics/resume`, {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ source: "navbar" }),
                }).catch(() => {})
              }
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
      <NavJumpModal
        open={jumpOpen}
        onClose={() => setJumpOpen(false)}
        query={jumpQuery}
        setQuery={setJumpQuery}
        options={jumpOptions}
      />
    </>
  );
};

export default Navbar;
