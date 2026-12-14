import React, { createContext, useContext, useState, useEffect } from "react";
import {
  personalInfo as fallbackPersonal,
  education as fallbackEducation,
} from "../data/personalData";
import { experience as fallbackExperience } from "../data/experienceData";
import { skillCategories as fallbackSkills } from "../data/skillsData";
import { fullstackProjects } from "../data/projects/fullstackProjects";
import { frontendProjects } from "../data/projects/frontendProjects";
import { codingProfiles as fallbackProfiles } from "../data/milestonesData";
import { getFeaturedCertifications } from "../data/certificatesData";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

const fallbackPortfolio = {
  personalInfo: fallbackPersonal,
  education: fallbackEducation,
  experience: fallbackExperience,
  skillCategories: fallbackSkills,
  projects: [...fullstackProjects, ...frontendProjects],
  codingProfiles: fallbackProfiles,
  certifications: getFeaturedCertifications(),
};

const PortfolioContext = createContext({
  portfolio: fallbackPortfolio,
  dbSource: "fallback",
  loaded: false,
});

const PortfolioProvider = ({ children }) => {
  const [portfolio, setPortfolio] = useState(fallbackPortfolio);
  const [dbSource, setDbSource] = useState("fallback");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(`${API_BASE}/api/portfolio`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!active || !data?.success || !data?.portfolio) return;
        const p = data.portfolio;
        const LINKEDIN_URL = "https://www.linkedin.com/in/ajit-kumar-saini/";
        const personalInfo = p.personalInfo
          ? {
              ...p.personalInfo,
              socials: { ...p.personalInfo.socials, linkedin: LINKEDIN_URL },
            }
          : fallbackPersonal;
        const codingProfiles = (
          p.codingProfiles?.length ? p.codingProfiles : fallbackProfiles
        ).map((item) =>
          item.name === "LinkedIn"
            ? { ...item, handle: "ajit-kumar-saini", url: LINKEDIN_URL }
            : item,
        );
        setPortfolio({
          personalInfo,
          education: p.education?.length ? p.education : fallbackEducation,
          experience: p.experience?.length ? p.experience : fallbackExperience,
          skillCategories: p.skillCategories?.length
            ? p.skillCategories
            : fallbackSkills,
          projects: p.projects?.length
            ? p.projects
            : fallbackPortfolio.projects,
          codingProfiles,
          certifications: p.certifications?.length
            ? p.certifications
            : fallbackPortfolio.certifications,
        });
        setDbSource(data.source || "mongodb");
        setLoaded(true);
      })
      .catch(() => {
        if (active) setLoaded(true);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <PortfolioContext.Provider value={{ portfolio, dbSource, loaded }}>
      {children}
    </PortfolioContext.Provider>
  );
};

const usePortfolio = () => useContext(PortfolioContext);

export { PortfolioProvider, usePortfolio };
