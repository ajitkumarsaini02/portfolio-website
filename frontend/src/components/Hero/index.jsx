import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Code2, Globe, FileDown, ArrowRight, GraduationCap } from "lucide-react";
import { personalInfo } from "../../data/portfolioData";
import { useLiveStats } from "../../context/LiveStatsContext";
import { trackResumeDownload } from "../../hooks/useAnalyticsTracker";
import HeroStats from "./HeroStats";

const Hero = () => {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const { stats: liveData, refreshKey } = useLiveStats();

  useEffect(() => {
    const role = personalInfo.roles[roleIdx];
    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayedText(role.substring(0, displayedText.length + 1));
        if (displayedText.length + 1 === role.length) setTimeout(() => setIsDeleting(true), 1600);
      } else {
        setDisplayedText(role.substring(0, displayedText.length - 1));
        if (displayedText.length === 0) {
          setIsDeleting(false);
          setRoleIdx((prev) => (prev + 1) % personalInfo.roles.length);
        }
      }
    }, isDeleting ? 35 : 70);
    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, roleIdx]);

  const scrollToProjects = (e) => {
    e.preventDefault();
    window.history.pushState({}, "", "/projects");
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="bento-hero-section">
      <div className="container bento-hero-grid">
        <motion.div className="bento-card bento-hero-intro" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <div className="bento-status-row">
            <span className="bento-live-pill">
              <span className="bento-live-dot" /> Available for Internships &amp; Full-Time Roles
            </span>
            <span className="bento-location">Ghaziabad, IN • ABESEC &apos;28</span>
          </div>

          <div>
            <h1 className="bento-hero-title">
              Engineering <span className="gradient-text">Scalable Web Apps</span> &amp; Algorithmic Systems.
            </h1>
            <div className="bento-hero-role">&gt; {displayedText}|</div>
            <p className="bento-hero-bio">
              Computer Science undergraduate building full-stack MERN applications and solving complex DSA problems ({liveData.totalSolvedAll}+ solved across LeetCode, CodeChef, Codeforces &amp; GFG).
            </p>
          </div>

          <div className="bento-hero-bottom">
            <div className="bento-actions">
              <a href="/projects" onClick={scrollToProjects} className="btn btn-primary">
                Explore Work <ArrowRight size={16} />
              </a>
              <a href={personalInfo.resumePath} download="Ajit_Kumar_Saini_Resume.pdf" onClick={() => trackResumeDownload("hero_button")} className="btn btn-outline">
                <FileDown size={16} /> Resume
              </a>
            </div>
            <div className="bento-socials">
              <a href={personalInfo.socials.github} target="_blank" rel="noreferrer" className="icon-btn" title="GitHub"><Github size={16} /></a>
              <a href={personalInfo.socials.linkedin} target="_blank" rel="noreferrer" className="icon-btn" title="LinkedIn"><Linkedin size={16} /></a>
              <a href={personalInfo.socials.leetcode} target="_blank" rel="noreferrer" className="icon-btn" title="LeetCode"><Code2 size={16} /></a>
              <a href={personalInfo.socials.codechef} target="_blank" rel="noreferrer" className="icon-btn" title="CodeChef"><Globe size={16} /></a>
            </div>
          </div>
        </motion.div>

        <motion.div className="bento-card bento-hero-photo" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <div className="bento-photo-wrap">
            <img src={personalInfo.photoPath} alt={personalInfo.name} />
          </div>
          <div className="bento-photo-caption">
            <strong>{personalInfo.name}</strong>
            <span className="badge"><GraduationCap size={13} /> 8.48 CGPA</span>
          </div>
        </motion.div>

        <HeroStats key={`stats-${refreshKey}`} liveData={liveData} />
      </div>
    </section>
  );
};

export { Hero };
export default Hero;
