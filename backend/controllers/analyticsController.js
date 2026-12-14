import { Analytics } from "../models/Analytics.js";
import { Contact } from "../models/Contact.js";
import { getDbStatus } from "../config/db.js";

const recordVisit = async (req, res) => {
  try {
    if (getDbStatus()) {
      await Analytics.create({
        type: "visit",
        path: req.body?.path || "/",
        ip: req.ip || req.headers["x-forwarded-for"] || "unknown",
        userAgent: req.headers["user-agent"] || "unknown",
      });
    }
    return res.status(200).json({ success: true });
  } catch {
    return res.status(200).json({ success: true, fallback: true });
  }
};

const recordResumeDownload = async (req, res) => {
  try {
    if (getDbStatus()) {
      await Analytics.create({
        type: "resume_download",
        target: req.body?.source || "resume_download_button",
        ip: req.ip || req.headers["x-forwarded-for"] || "unknown",
        userAgent: req.headers["user-agent"] || "unknown",
      });
    }
    return res
      .status(200)
      .json({ success: true, message: "Resume download recorded." });
  } catch {
    return res.status(200).json({ success: true, fallback: true });
  }
};

const getAnalyticsSummary = async (req, res) => {
  try {
    if (!getDbStatus()) {
      return res
        .status(200)
        .json({
          success: true,
          totalVisits: 0,
          resumeDownloads: 0,
          totalMessages: 0,
          unreadMessages: 0,
          resumeSources: [],
          pageViews: [],
          dailyActivity: [],
        });
    }
    const since = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const [
      totalVisits,
      resumeDownloads,
      totalMessages,
      unreadMessages,
      resumeSources,
      pageViews,
      dailyActivity,
    ] = await Promise.all([
      Analytics.countDocuments({ type: "visit" }),
      Analytics.countDocuments({ type: "resume_download" }),
      Contact.countDocuments(),
      Contact.countDocuments({ status: "unread" }),
      Analytics.aggregate([
        { $match: { type: "resume_download" } },
        { $group: { _id: "$target", count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]),
      Analytics.aggregate([
        { $match: { type: "visit" } },
        { $group: { _id: "$path", count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 5 },
      ]),
      Analytics.aggregate([
        { $match: { createdAt: { $gte: since } } },
        {
          $group: {
            _id: {
              date: {
                $dateToString: { format: "%Y-%m-%d", date: "$createdAt" },
              },
              type: "$type",
            },
            count: { $sum: 1 },
          },
        },
        { $sort: { "_id.date": 1 } },
      ]),
    ]);

    return res.status(200).json({
      success: true,
      totalVisits,
      resumeDownloads,
      totalMessages,
      unreadMessages,
      resumeSources,
      pageViews,
      dailyActivity,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export { recordVisit, recordResumeDownload, getAnalyticsSummary };
export default getAnalyticsSummary;
