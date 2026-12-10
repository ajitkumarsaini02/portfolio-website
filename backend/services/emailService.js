import { escapeHtml, createTransporter, wrapEmailShell } from "./email/emailShell.js";
import { buildOwnerEmailHtml, buildSenderEmailHtml } from "./email/emailTemplates.js";

const sendContactEmails = async ({ name, email, subject, message }) => {
  const transporter = createTransporter();
  const receiver = process.env.NOTIFY_EMAIL || process.env.SMTP_USER || "ajitkumarsaini02@gmail.com";

  if (!transporter) {
    console.log(`📨 [Email Demo Mode] ${name} (${email}): "${subject}" - ${message}`);
    return { success: true, mode: "demo_logged" };
  }

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject || "Portfolio Inquiry");
  const safeMessage = escapeHtml(message).replace(/\n/g, "<br/>");
  const timestamp = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" });
  const replyUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent(`Re: ${subject || "Portfolio Inquiry"}`)}`;
  const portfolioUrl = process.env.CLIENT_URL || "https://ajitkumarsaini.vercel.app/";

  const ownerHtml = buildOwnerEmailHtml({ safeName, safeEmail, safeSubject, safeMessage, timestamp, replyUrl, portfolioUrl });
  const senderHtml = buildSenderEmailHtml({ safeName, safeSubject, safeMessage, portfolioUrl });

  try {
    await transporter.sendMail({
      from: `"ajit.dev Portfolio" <${process.env.SMTP_USER}>`,
      to: receiver,
      replyTo: email,
      subject: `New Inquiry: ${subject || "Portfolio Contact"} — ${name}`,
      html: ownerHtml,
    });

    await transporter.sendMail({
      from: `"Ajit Kumar Saini" <${process.env.SMTP_USER}>`,
      to: email,
      subject: `Message received — Ajit Kumar Saini`,
      html: senderHtml,
    });

    return { success: true, mode: "sent" };
  } catch (error) {
    console.error("❌ [Email Service] Send failed:", error.message);
    return { success: false, mode: "error", error: error.message };
  }
};

export { sendContactEmails, createTransporter, wrapEmailShell, escapeHtml };
export default sendContactEmails;
