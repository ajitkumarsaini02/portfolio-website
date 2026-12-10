import React from "react";
import { motion } from "framer-motion";
import { User } from "lucide-react";
import { useLiveStats } from "../../../context/LiveStatsContext";
import { usePortfolio } from "../../../context/PortfolioContext";
import { getAboutHighlights, getLiveProfileStats } from "./aboutConfig";
import AboutBioCards from "./AboutBioCards";
import AboutSkillsAndProfiles from "./AboutSkillsAndProfiles";

const About = () => {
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

        <AboutBioCards personalInfo={personalInfo} stats={stats} />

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

export default About;
