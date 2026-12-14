import { Portfolio } from "../models/Portfolio.js";
import { portfolioSeed } from "../seed/portfolioSeed.js";
import { getDbStatus } from "../config/db.js";

const ensurePortfolioSeeded = async () => {
  if (!getDbStatus()) return null;
  try {
    const existing = await Portfolio.findOne({ slug: "main" });
    if (existing) return existing;
    const created = await Portfolio.create(portfolioSeed);
    console.log("🌱 [DB] Portfolio data seeded into MongoDB.");
    return created;
  } catch (error) {
    console.error("❌ [DB] Portfolio seed error:", error.message);
    return null;
  }
};

const getPortfolioData = async (req, res) => {
  try {
    if (!getDbStatus()) {
      return res
        .status(200)
        .json({ success: true, source: "fallback", portfolio: portfolioSeed });
    }
    let doc = await Portfolio.findOne({ slug: "main" }).lean();
    if (!doc) {
      doc = await ensurePortfolioSeeded();
    }
    return res.status(200).json({
      success: true,
      source: "mongodb",
      portfolio: doc || portfolioSeed,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const updatePortfolioData = async (req, res) => {
  try {
    if (!getDbStatus()) {
      return res
        .status(503)
        .json({ success: false, message: "Database not connected" });
    }
    const updated = await Portfolio.findOneAndUpdate(
      { slug: "main" },
      { $set: req.body },
      { new: true, upsert: true },
    );
    return res.status(200).json({ success: true, portfolio: updated });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export { ensurePortfolioSeeded, getPortfolioData, updatePortfolioData };
