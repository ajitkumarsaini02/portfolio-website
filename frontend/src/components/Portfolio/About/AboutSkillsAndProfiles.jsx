import React from "react";
import { ArrowUpRight } from "lucide-react";
import { PRINCIPLES } from "./aboutConfig";

const AboutSkillsAndProfiles = ({
  highlights,
  skillCategories,
  codingProfiles,
  liveProfileStats,
}) => (
  <>
    <div className="mp-about-subhead">
      <span className="mp-about-eyebrow">PROOF OF PRACTICE</span>
    </div>
    <div className="mp-about-metrics-strip">
      {highlights.map((item) => (
        <div key={item.label} className="mp-about-metric-cell">
          <span className="mp-about-metric-label">{item.label}</span>
          <div className="mp-about-metric-val">
            {item.value}
            {item.suffix && <span>{item.suffix}</span>}
          </div>
          <span className="mp-about-metric-sub">{item.sub}</span>
        </div>
      ))}
    </div>

    <div className="mp-about-subhead">
      <span className="mp-about-eyebrow">TECHNICAL EXPERTISE</span>
    </div>
    <div className="mp-about-skills-rows">
      {skillCategories.map((cat, idx) => (
        <div key={cat.category} className="mp-about-skill-row">
          <div className="mp-about-skill-cat">
            <span className="mp-about-row-idx">
              {String(idx + 1).padStart(2, "0")}
            </span>
            <span>{cat.category.toUpperCase()}</span>
          </div>
          <div className="mp-about-skill-list">
            {cat.skills.map((skill) => (
              <span key={skill.name} className="mp-about-skill-chip">
                {skill.name}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>

    <div className="mp-about-subhead">
      <span className="mp-about-eyebrow">COMPETITIVE PROFILES</span>
    </div>
    <div className="mp-about-profiles-grid">
      {codingProfiles.map((profile) => (
        <a
          key={profile.name}
          href={profile.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mp-about-profile-cell"
        >
          <div className="mp-about-profile-top">
            <span className="mp-about-profile-title">{profile.name}</span>
            <span className="mp-about-profile-handle">{profile.handle}</span>
          </div>
          <div className="mp-about-profile-stat">
            {liveProfileStats[profile.name] || profile.stats}
          </div>
          <div className="mp-about-profile-cta">
            <span>{profile.name.toUpperCase()} PROFILE</span>
            <ArrowUpRight size={13} />
          </div>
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
  </>
);

export default AboutSkillsAndProfiles;
