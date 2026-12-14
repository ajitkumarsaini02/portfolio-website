import express from "express";
import {
  getPortfolioData,
  updatePortfolioData,
} from "../controllers/portfolioController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getPortfolioData);
router.put("/", authMiddleware, updatePortfolioData);

export { router };
export default router;
