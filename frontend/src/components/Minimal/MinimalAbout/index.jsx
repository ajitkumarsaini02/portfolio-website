import React from "react";
import { motion } from "framer-motion";
import { User } from "lucide-react";
import { useLiveStats } from "../../../context/LiveStatsContext";
import { usePortfolio } from "../../../context/PortfolioContext";
import { getAboutHighlights, getLiveProfileStats } from "./aboutConfig";
import AboutSkillsAndProfiles from "./AboutSkillsAndProfiles";

const MinimalAbout = () => {
  const { stats } = useLiveStats();
  const { portfolio } = usePortfolio();
  const { personalInfo, skillCategories, codingProfiles } = portfolio;

  const highlights = getAboutHighlights(stats);
  const liveProfileStats = getLiveProfileStats(stats);

  return (
    <section id="about" className="mp-section">
      <motion.div
        className="mp-container"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mp-section-header">
          <div className="mp-pill-badge">
            <User size={13} />
            <span>Know About Me And My Tech Stack</span>
          </div>
          <h2 className="mp-section-title">About Me</h2>
        </div>

        <div className="mp-about-text">
          <p style={{ marginBottom: "14px" }}>
            I&rsquo;m a pre-final (3rd year) <strong>{personalInfo.degree}</strong> undergraduate (CGPA{" "}
            <strong>{personalInfo.cgpa}</strong>) at <strong>{personalInfo.college}</strong>,
            with hands-on experience building full-stack MERN &amp; Spring Boot applications.
          </p>
          <p style={{ marginBottom: "14px" }}>
            My flagship full-stack creation is <strong>CodeTrack</strong> — a DSA tracking
            platform syncing data from 5 coding platforms through a JWT-secured REST API. I have
            solved <strong>{stats?.leetcode?.totalSolved ?? 746}+ LeetCode problems</strong>{" "}
            (Contest Rating: {stats?.leetcode?.rating ?? 1750}, 100 Days Streak Badge), achieved{" "}
            <strong>2-Star status on CodeChef</strong>, and contributed{" "}
            <strong>20+ pull requests</strong> to open-source organizations in{" "}
            <strong>GSSoC 2026</strong>.
          </p>
          <p>
            I am actively looking for <strong>software engineering internships</strong> and
            developer opportunities where I can build reliable, scalable web applications.
          </p>
        </div>

        <AboutSkillsAndProfiles
          highlights={highlights}
          skillCategories={skillCategories}
          codingProfiles={codingProfiles}
          liveProfileStats={liveProfileStats}
        />
      </motion.div>
    </section>
  );
};

export default MinimalAbout;
