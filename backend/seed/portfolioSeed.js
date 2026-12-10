import { personalInfo, education, experience } from "./data/personalAndEdu.js";
import { skillCategories, codingProfiles } from "./data/skillsAndProfiles.js";
import { fullstackSeedProjects } from "./data/projectsFullstack.js";
import { frontendSeedProjects } from "./data/projectsFrontend.js";
import { certsPart1 } from "./data/certsPart1.js";
import { certsPart2 } from "./data/certsPart2.js";

const portfolioSeed = {
  slug: "main",
  personalInfo,
  education,
  experience,
  skillCategories,
  projects: [...fullstackSeedProjects, ...frontendSeedProjects],
  codingProfiles,
  certifications: [...certsPart1, ...certsPart2],
};

export { portfolioSeed };
export default portfolioSeed;
