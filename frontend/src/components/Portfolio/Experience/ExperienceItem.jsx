import React from "react";
import { ArrowUpRight } from "lucide-react";

const ExperienceItem = ({ item, index }) => (
  <div className="mp-edu-row">
    <span className="mp-edu-idx">{String(index + 1).padStart(2, "0")}</span>
    <div className="mp-edu-main">
      <h3 className="mp-edu-degree">{item.title}</h3>
      <p className="mp-edu-inst">{item.org}</p>
      {item.bullets?.length > 0 && (
        <ul className="mp-timeline-bullets" style={{ marginTop: "8px" }}>
          {item.bullets.map((point, i) => (
            <li key={i}>{point}</li>
          ))}
        </ul>
      )}
      {item.links?.length > 0 && (
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "14px",
            marginTop: "10px",
          }}
        >
          {item.links.map((lnk) => (
            <a
              key={lnk.label}
              href={lnk.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mp-timeline-link"
              style={{ marginTop: 0 }}
            >
              <span>{lnk.label}</span>
              <ArrowUpRight size={13} />
            </a>
          ))}
        </div>
      )}
    </div>
    <div className="mp-edu-meta">
      <span className="mp-edu-period">{item.period}</span>
      {item.badge && <span className="mp-edu-score">{item.badge}</span>}
    </div>
  </div>
);

export default ExperienceItem;
