import React from "react";
import { motion } from "framer-motion";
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
    <section id="about" className="mp-section mp-about-editorial">
      <motion.div
        className="mp-container"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mp-about-header">
          <div>
            <span className="mp-about-eyebrow">02 / A LITTLE ABOUT ME</span>
            <h2 className="mp-about-heading">
              Beyond the <em>code.</em>
            </h2>
          </div>
          <p className="mp-about-sub">
            The engineer behind the projects, algorithms, and full-stack
            systems.
          </p>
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
