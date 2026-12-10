import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Building2, Calendar, ArrowUpRight } from "lucide-react";
import { usePortfolio } from "../../context/PortfolioContext";

const MinimalExperience = () => {
  const { portfolio } = usePortfolio();
  const { experience, education } = portfolio;

  const TIMELINE_ITEMS = [
    ...experience.map((exp) => ({
      badge: exp.badge ? `${exp.type} • ${exp.badge}` : exp.type,
      title: exp.role,
      org: exp.organization,
      period: exp.period,
      bullets: exp.points,
      links: [
        exp.github ? { label: exp.certificateId ? `GitHub Repo • ID: ${exp.certificateId}` : "View Repository", href: exp.github } : null,
        exp.certificate ? { label: "Certificate", href: exp.certificate } : null,
      ].filter(Boolean),
    })),
    ...education.map((edu) => ({
      badge: edu.score,
      title: edu.degree,
      org: edu.institution,
      period: edu.period,
      summary: edu.details,
    })),
  ];
  return (
    <section id="experience" className="mp-section">
      <motion.div
        className="mp-container"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mp-section-header">
          <div className="mp-pill-badge">
            <GraduationCap size={13} />
            <span>Overview Of My Career &amp; Academic Journey</span>
          </div>
          <h2 className="mp-section-title">Experience &amp; Education</h2>
        </div>

        <div className="mp-timeline">
          {TIMELINE_ITEMS.map((item, idx) => {
            const side = idx % 2 === 0 ? "left" : "right";
            return (
              <div
                key={`${item.title}-${idx}`}
                className={`mp-timeline-item mp-timeline-item--${side}`}
              >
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
              </div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
};

export default MinimalExperience;
