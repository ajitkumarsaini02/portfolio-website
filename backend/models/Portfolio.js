import mongoose from "mongoose";

const portfolioSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      default: "main",
      unique: true,
      index: true,
    },
    personalInfo: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },
    education: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },
    experience: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },
    skillCategories: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },
    projects: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },
    codingProfiles: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },
    certifications: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },
  },
  { timestamps: true },
);

const Portfolio = mongoose.model("Portfolio", portfolioSchema);

export { Portfolio };
export default Portfolio;
