import React from "react";
import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { usePortfolio } from "../../../context/PortfolioContext";
import ExperienceItem from "./ExperienceItem";

const Experience = () => {
  const { portfolio } = usePortfolio();
  const { experience } = portfolio;

  const TIMELINE_ITEMS = experience.map((exp) => ({
    badge: exp.badge ? `${exp.type} • ${exp.badge}` : exp.type,
    title: exp.role,
    org: exp.organization,
    period: exp.period,
    bullets: exp.points,
    links: [
      exp.github
        ? {
            label: exp.certificateId
              ? `GitHub Repo • ID: ${exp.certificateId}`
              : "View Repository",
            href: exp.github,
          }
        : null,
      exp.certificate ? { label: "Certificate", href: exp.certificate } : null,
    ].filter(Boolean),
  }));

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
            <Briefcase size={13} />
            <span>Internships &amp; Open Source Journey</span>
          </div>
          <h2 className="mp-section-title">Experience</h2>
        </div>

        <div className="mp-edu-list">
          {TIMELINE_ITEMS.map((item, idx) => (
            <ExperienceItem
              key={`${item.title}-${idx}`}
              item={item}
              index={idx}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Experience;
