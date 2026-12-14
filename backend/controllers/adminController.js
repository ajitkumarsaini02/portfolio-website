import { Contact } from "../models/Contact.js";
import { getDbStatus } from "../config/db.js";
import { sendReplyEmail } from "../services/replyService.js";

const adminLogin = (req, res) => {
  const { password } = req.body || {};
  const expectedPassword = process.env.ADMIN_PASSWORD || "Ajit@Admin2026";
  const token = process.env.ADMIN_TOKEN || "ajit_admin_token_secure_2026";

  if (!password || password !== expectedPassword) {
    return res
      .status(401)
      .json({ success: false, message: "Invalid admin password." });
  }
  return res
    .status(200)
    .json({ success: true, token, message: "Welcome back, Ajit!" });
};

const getAdminMessages = async (req, res) => {
  try {
    if (!getDbStatus())
      return res
        .status(200)
        .json({ success: true, messages: [], mode: "memory_only" });
    const { status } = req.query;
    const filter =
      status === "starred"
        ? { starred: true }
        : status && status !== "all"
          ? { status }
          : {};
    const messages = await Contact.find(filter)
      .sort({ starred: -1, createdAt: -1 })
      .limit(100);
    return res
      .status(200)
      .json({ success: true, total: messages.length, messages });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const updateMessageStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    if (!["unread", "read", "replied"].includes(status)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid status value." });
    }
    const updated = await Contact.findByIdAndUpdate(
      id,
      { status },
      { new: true },
    );
    return res
      .status(200)
      .json({ success: true, message: "Status updated.", data: updated });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const updateMessageMeta = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = {};
    if (typeof req.body?.starred === "boolean")
      updates.starred = req.body.starred;
    if (typeof req.body?.note === "string")
      updates.note = req.body.note.trim().slice(0, 500);
    const updated = await Contact.findByIdAndUpdate(id, updates, { new: true });
    return res.status(200).json({ success: true, data: updated });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const deleteMessage = async (req, res) => {
  try {
    await Contact.findByIdAndDelete(req.params.id);
    return res
      .status(200)
      .json({ success: true, message: "Message deleted successfully." });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const replyToMessage = async (req, res) => {
  try {
    const { id } = req.params;
    const { replyText, subject } = req.body || {};
    if (!replyText?.trim())
      return res
        .status(400)
        .json({ success: false, message: "Reply text is required." });
    const message = await Contact.findById(id);
    if (!message)
      return res
        .status(404)
        .json({ success: false, message: "Message not found." });

    let emailSent = false;
    let emailError = null;
    try {
      await sendReplyEmail({
        to: message.email,
        name: message.name,
        subject: subject || `Re: ${message.subject}`,
        replyText: replyText.trim(),
      });
      emailSent = true;
    } catch (err) {
      emailError = err.message;
    }
    message.status = "replied";
    await message.save();
    const gmailWebUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(message.email)}&su=${encodeURIComponent(subject || "Re: " + message.subject)}&body=${encodeURIComponent(replyText.trim())}`;
    return res
      .status(200)
      .json({
        success: true,
        emailSent,
        emailError,
        gmailWebUrl,
        data: message,
      });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export {
  adminLogin,
  getAdminMessages,
  updateMessageStatus,
  updateMessageMeta,
  deleteMessage,
  replyToMessage,
};
export default adminLogin;
