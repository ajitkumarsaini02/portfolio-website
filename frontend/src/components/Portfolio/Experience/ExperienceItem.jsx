import React from "react";
import { Building2, Calendar, ArrowUpRight } from "lucide-react";

const ExperienceItem = ({ item, side }) => (
  <div className={`mp-timeline-item mp-timeline-item--${side}`}>
    <span className="mp-timeline-dot" aria-hidden="true" />
    <div className="mp-timeline-card">
      {item.badge && <span className="mp-timeline-badge">{item.badge}</span>}
      <h3 className="mp-timeline-role">{item.title}</h3>
      <div className="mp-timeline-meta">
        <span className="mp-timeline-meta-item">
          <Building2 size={12} />
          <span>{item.org}</span>
        </span>
        <span className="mp-timeline-meta-item">
          <Calendar size={12} />
          <span>{item.period}</span>
        </span>
      </div>

      {item.summary && <p className="mp-timeline-desc">{item.summary}</p>}

      {item.bullets?.length > 0 && (
        <ul className="mp-timeline-bullets">
          {item.bullets.map((point, i) => (
            <li key={i}>{point}</li>
          ))}
        </ul>
      )}

      {item.links?.length > 0 && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "14px", marginTop: "10px" }}>
          {item.links.map((lnk) => (
            <a key={lnk.label} href={lnk.href} target="_blank" rel="noopener noreferrer" className="mp-timeline-link" style={{ marginTop: 0 }}>
              <span>{lnk.label}</span>
              <ArrowUpRight size={13} />
            </a>
          ))}
        </div>
      )}
    </div>
  </div>
);

export default ExperienceItem;
