import React from "react";
import { GraduationCap, Award, Code, MapPin, GitPullRequest, CheckCircle2 } from "lucide-react";
import { useLiveStats } from "../../context/LiveStatsContext";
import ScrollReveal from "../ScrollReveal";

const About = () => {
  const { stats: liveData } = useLiveStats();

  const highlights = [
    { icon: GraduationCap, text: "B.Tech in CSE at ABES Engineering College (8.48/10 CGPA)." },
    { icon: Code, text: "Full-stack proficiency in React.js, Node.js, Express, MongoDB & JWT." },
    { icon: Award, text: `${liveData.leetcode.totalSolved}+ LeetCode problems solved (Rating ${liveData.leetcode.rating}, Peak ${liveData.leetcode.maxRating}).` },
    { icon: GitPullRequest, text: `${liveData.github.pullRequests}+ pull requests merged in GSSoC 2026.` },
    { icon: MapPin, text: "Based in Ghaziabad, India — open to hybrid and remote roles." },
  ];

  return (
    <section id="about" className="section">
      <div className="container">
        <ScrollReveal>
          <div className="section-header">
            <span className="section-eyebrow">
              <GraduationCap size={14} /> 01 / Overview
            </span>
            <h2 className="section-title">
              Engineering Philosophy &amp; <span className="gradient-text">Background</span>
            </h2>
          </div>
        </ScrollReveal>

        <div className="bento-about-grid">
          <div className="bento-card bento-about-main">
            <h3 style={{ fontSize: "1.35rem" }}>Turning Complex Problems Into Clean, Scalable Software</h3>
            <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>
              I bridge solid computer science fundamentals with production-grade MERN engineering. From building real-time analytics dashboards like CodeTrack to completing the HCLTech NASSCOM Retail Inventory internship, I focus on clean architecture, low-latency APIs, and intuitive user interfaces.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "auto" }}>
              <span className="tech-tag">System Design</span>
              <span className="tech-tag">RESTful APIs</span>
              <span className="tech-tag">C++ &amp; DSA</span>
              <span className="tech-tag">MongoDB Indexing</span>
            </div>
          </div>

          <div className="bento-card bento-about-list">
            {highlights.map((item, idx) => (
              <div key={idx} className="bento-highlight-row">
                <CheckCircle2 size={17} style={{ color: "var(--primary)", flexShrink: 0, marginTop: "2px" }} />
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export { About };
export default About;
