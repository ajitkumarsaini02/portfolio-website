import nodemailer from "nodemailer";
import { wrapEmailShell, escapeHtml } from "./emailService.js";

const sendReplyEmail = async ({ to, name, subject, replyText }) => {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS ? process.env.SMTP_PASS.replace(/\s+/g, "") : "";

  if (!user || !pass || pass === "your_gmail_app_password") {
    throw new Error("SMTP credentials not configured.");
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
    connectionTimeout: 4000,
    greetingTimeout: 4000,
    socketTimeout: 5000,
  });

  const safeName = escapeHtml(name || "there");
  const safeReply = escapeHtml(replyText).replace(/\n/g, "<br/>");
  const portfolioUrl = process.env.CLIENT_URL || "https://ajit-kumar-saini-portfolio.vercel.app/";

  const html = wrapEmailShell({
    badge: "DIRECT REPLY",
    heading: `Hi ${safeName},`,
    bodyHtml: `
      <div style="border:1px solid #e2e8f0;border-left:3px solid #14b8a6;border-radius:8px;padding:14px 16px;font-size:14px;line-height:1.65;color:#1e293b;margin-bottom:22px;">
        ${safeReply}
      </div>

      <div style="padding-top:16px;border-top:1px solid #e2e8f0;">
        <div style="font-size:14px;font-weight:600;color:#111827;margin-bottom:2px;">Ajit Kumar Saini</div>
        <div style="font-size:12px;color:#64748b;margin-bottom:10px;">Full-Stack Developer &amp; Competitive Programmer</div>
        <div style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;">
          <a href="${portfolioUrl}" style="color:#0d9488;text-decoration:none;margin-right:14px;">Portfolio ↗</a>
          <a href="mailto:ajitkumarsaini02@gmail.com" style="color:#0d9488;text-decoration:none;">ajitkumarsaini02@gmail.com</a>
        </div>
      </div>
    `,
    footerNote: "RESPONSE VIA AJIT.DEV ADMIN CONSOLE",
  });

  return transporter.sendMail({
    from: `"Ajit Kumar Saini" <${user}>`,
    to,
    subject: subject || "Response from Ajit Kumar Saini",
    html,
  });
};

export { sendReplyEmail };
export default sendReplyEmail;
