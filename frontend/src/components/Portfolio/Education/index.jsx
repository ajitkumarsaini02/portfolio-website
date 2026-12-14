import React from "react";
import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { usePortfolio } from "../../../context/PortfolioContext";

const Education = () => {
  const { portfolio } = usePortfolio();
  const { education } = portfolio;

  return (
    <section id="education" className="mp-section">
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
            <span>Academic Background</span>
          </div>
          <h2 className="mp-section-title">Education</h2>
        </div>

        <div className="mp-edu-list">
          {education.map((edu, idx) => (
            <div key={`${edu.degree}-${idx}`} className="mp-edu-row">
              <span className="mp-edu-idx">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <div className="mp-edu-main">
                <h3 className="mp-edu-degree">{edu.degree}</h3>
                <p className="mp-edu-inst">{edu.institution}</p>
                {edu.details && <p className="mp-edu-details">{edu.details}</p>}
              </div>
              <div className="mp-edu-meta">
                <span className="mp-edu-period">{edu.period}</span>
                {edu.score && <span className="mp-edu-score">{edu.score}</span>}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Education;
