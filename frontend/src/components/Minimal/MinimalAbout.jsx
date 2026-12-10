import React from "react";
import { motion } from "framer-motion";
import {
  User,
  Layout,
  Server,
  Binary,
  Wrench,
  ArrowUpRight,
} from "lucide-react";
import { useLiveStats } from "../../context/LiveStatsContext";
import { usePortfolio } from "../../context/PortfolioContext";

const CATEGORY_ICONS = {
  Layout,
  Server,
  Binary,
  Wrench,
};

const PRINCIPLES = [
  { num: "01", text: "CLARITY BEFORE COMPLEXITY" },
  { num: "02", text: "ACCESSIBILITY IS PART OF QUALITY" },
  { num: "03", text: "MEASURE, THEN OPTIMIZE" },
  { num: "04", text: "LEAVE THE CODE BETTER" },
];

const MinimalAbout = () => {
  const { stats } = useLiveStats();
  const { portfolio } = usePortfolio();
  const { personalInfo, skillCategories, codingProfiles } = portfolio;

  const highlights = [
    {
      value: `${stats?.leetcode?.totalSolved ?? 746}`,
      suffix: "+",
      label: "LeetCode Solved",
      sub: `Rating ${stats?.leetcode?.rating ?? 1750}`,
    },
    {
      value: `${stats?.codechef?.rating ?? 1525}`,
      suffix: "",
      label: "CodeChef Rating",
      sub: `${stats?.codechef?.stars ?? 2}★ Coder • ${stats?.codechef?.totalSolved ?? 695}+ Solved`,
    },
    {
      value: "8.48",
      suffix: "/10",
      label: "B.Tech CGPA",
      sub: "Pre-final (3rd Year) • ABES",
    },
    {
      value: `${stats?.totalSolvedAll ?? 1572}`,
      suffix: "+",
      label: "Total DSA Solved",
      sub: `${stats?.github?.publicRepos ?? 23} Repos • 20+ PRs`,
    },
  ];

  const liveProfileStats = {
    LeetCode: `${stats?.leetcode?.totalSolved ?? 746} Solved • Rating ${stats?.leetcode?.rating ?? 1750}`,
    GitHub: `${stats?.github?.publicRepos ?? 23} Repos • 20+ Merged PRs`,
    CodeChef: `${stats?.codechef?.stars ?? 2}★ Coder • Rating ${stats?.codechef?.rating ?? 1525}`,
    Codeforces: `Rating ${stats?.codeforces?.rating ?? 1022} • ${stats?.codeforces?.totalSolved ?? 36} Solved`,
    GeeksforGeeks: `${stats?.gfg?.totalSolved ?? 95} Solved • Active Practice`,
    LinkedIn: "Professional Network",
  };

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

        <div className="mp-stats-grid">
          {highlights.map((item) => (
            <div key={item.label} className="mp-stat-card">
              <div className="mp-stat-value">
                {item.value}
                {item.suffix && <span>{item.suffix}</span>}
              </div>
              <div className="mp-stat-label">{item.label}</div>
              <div className="mp-stat-sub">{item.sub}</div>
            </div>
          ))}
        </div>

        <div className="mp-skills-categories">
          {skillCategories.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.icon] || Layout;
            return (
              <div key={cat.category} className="mp-skill-cat-card">
                <h3 className="mp-skill-cat-title">
                  <Icon size={15} />
                  <span>{cat.category}</span>
                </h3>
                <div className="mp-skill-cat-pills">
                  {cat.skills.map((skill) => (
                    <span key={skill.name} className="mp-tech-pill">
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mp-profiles-grid">
          {codingProfiles.map((profile) => (
            <a
              key={profile.name}
              href={profile.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mp-profile-link-card"
            >
              <div>
                <div className="mp-profile-name">
                  {profile.name} <span style={{ color: "var(--mp-text-muted)", fontWeight: 400 }}>({profile.handle})</span>
                </div>
                <div className="mp-profile-stats">
                  {liveProfileStats[profile.name] || profile.stats}
                </div>
              </div>
              <ArrowUpRight size={15} className="mp-profile-arrow" />
            </a>
          ))}
        </div>

        <div className="mp-principles-grid">
          {PRINCIPLES.map((p) => (
            <div key={p.num} className="mp-principle-card">
              <span className="mp-principle-num">{p.num}</span>
              <span style={{ color: "var(--mp-text-muted)" }}>/</span>
              <span>{p.text}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default MinimalAbout;
