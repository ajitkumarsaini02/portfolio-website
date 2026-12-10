import React from "react";
import { motion } from "framer-motion";
import { Sun, Moon, Menu, X, FileText, RotateCw, Zap } from "lucide-react";
import { personalInfo } from "../../data/portfolioData";
import { useLiveStats } from "../../context/LiveStatsContext";
import MagneticButton from "../MagneticButton";
import { trackResumeDownload } from "../../hooks/useAnalyticsTracker";

const NavActions = ({ theme, toggleTheme, recruiterMode, toggleRecruiterMode, mobileMenuOpen, setMobileMenuOpen }) => {
  const { loading, refreshStats } = useLiveStats();

  return (
    <div className="nav-actions">
      <button
        type="button"
        onClick={toggleRecruiterMode}
        className={`recruiter-toggle-btn ${recruiterMode ? "active" : ""}`}
        title="Toggle 1-Click Recruiter Fast-Track View"
      >
        <Zap size={14} />
        <span>{recruiterMode ? "Exit Fast-Track" : "Recruiter"}</span>
      </button>

      <MagneticButton strength={0.4}>
        <motion.button
          onClick={refreshStats}
          disabled={loading}
          className="icon-btn"
          aria-label="Refresh live coding stats"
          title={loading ? "Refreshing live stats..." : "Refresh Live Stats"}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
        >
          <motion.div animate={{ rotate: loading ? 360 : 0 }} transition={{ repeat: loading ? Infinity : 0, duration: 1, ease: "linear" }}>
            <RotateCw size={16} />
          </motion.div>
        </motion.button>
      </MagneticButton>

      <MagneticButton strength={0.4}>
        <motion.button
          onClick={toggleTheme}
          className="icon-btn"
          aria-label="Toggle dark/light theme"
          title={`Switch to ${theme === "dark" ? "Light" : "Dark"} Mode`}
          whileHover={{ scale: 1.08, rotate: 180 }}
          whileTap={{ scale: 0.92 }}
        >
          {theme === "dark" ? <Moon size={17} /> : <Sun size={17} />}
        </motion.button>
      </MagneticButton>

      <MagneticButton strength={0.25}>
        <motion.a
          href={personalInfo.resumePath}
          download="Ajit_Kumar_Saini_Resume.pdf"
          onClick={() => trackResumeDownload("navbar_button")}
          className="btn btn-primary btn-sm desktop-resume-btn"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
        >
          <FileText size={15} /> Resume
        </motion.a>
      </MagneticButton>

      <button className="icon-btn mobile-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle Menu">
        {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>
    </div>
  );
};

export { NavActions };
export default NavActions;
