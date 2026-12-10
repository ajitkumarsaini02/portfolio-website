import React from "react";
import { Layout, ArrowUpRight } from "lucide-react";
import { CATEGORY_ICONS, PRINCIPLES } from "./aboutConfig";

const AboutSkillsAndProfiles = ({ highlights, skillCategories, codingProfiles, liveProfileStats }) => (
  <>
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
                <span key={skill.name} className="mp-tech-pill">{skill.name}</span>
              ))}
            </div>
          </div>
        );
      })}
    </div>

    <div className="mp-profiles-grid">
      {codingProfiles.map((profile) => (
        <a key={profile.name} href={profile.url} target="_blank" rel="noopener noreferrer" className="mp-profile-link-card">
          <div>
            <div className="mp-profile-name">
              {profile.name} <span style={{ color: "var(--mp-text-muted)", fontWeight: 400 }}>({profile.handle})</span>
            </div>
            <div className="mp-profile-stats">{liveProfileStats[profile.name] || profile.stats}</div>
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
  </>
);

export default AboutSkillsAndProfiles;
