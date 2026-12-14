import {
  escapeHtml,
  createTransporter,
  wrapEmailShell,
} from "./email/emailShell.js";
import {
  buildOwnerEmailHtml,
  buildSenderEmailHtml,
} from "./email/emailTemplates.js";
import { sendViaHttpApi } from "./email/httpMailer.js";

const sendContactEmails = async ({ name, email, subject, message }) => {
  const receiver =
    process.env.NOTIFY_EMAIL ||
    process.env.SMTP_USER ||
    "ajitkumarsaini02@gmail.com";
  const senderAddr = process.env.SMTP_USER || receiver;
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject || "Portfolio Inquiry");
  const safeMessage = escapeHtml(message).replace(/\n/g, "<br/>");
  const timestamp = new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "short",
  });
  const replyUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent(`Re: ${subject || "Portfolio Inquiry"}`)}`;
  const portfolioUrl =
    process.env.CLIENT_URL || "https://ajitkumarsaini.vercel.app/";

  const ownerHtml = buildOwnerEmailHtml({
    safeName,
    safeEmail,
    safeSubject,
    safeMessage,
    timestamp,
    replyUrl,
    portfolioUrl,
  });
  const senderHtml = buildSenderEmailHtml({
    safeName,
    safeSubject,
    safeMessage,
    portfolioUrl,
  });

  try {
    if (
      process.env.GAS_MAIL_WEBHOOK ||
      process.env.BREVO_API_KEY ||
      process.env.RESEND_API_KEY
    ) {
      await sendViaHttpApi({
        fromName: "ajit.dev Portfolio",
        fromEmail: senderAddr,
        to: receiver,
        replyTo: email,
        subject: `New Inquiry: ${subject || "Portfolio Contact"} — ${name}`,
        html: ownerHtml,
      });
      await sendViaHttpApi({
        fromName: "Ajit Kumar Saini",
        fromEmail: senderAddr,
        to: email,
        subject: "Message received — Ajit Kumar Saini",
        html: senderHtml,
      });
      return { success: true, mode: "sent" };
    }

    const transporter = createTransporter();
    if (!transporter) {
      console.log(
        `📨 [Email Demo Mode] ${name} (${email}): "${subject}" - ${message}`,
      );
      return { success: true, mode: "demo_logged" };
    }

    await transporter.sendMail({
      from: `"ajit.dev Portfolio" <${senderAddr}>`,
      to: receiver,
      replyTo: email,
      subject: `New Inquiry: ${subject || "Portfolio Contact"} — ${name}`,
      html: ownerHtml,
    });
    await transporter.sendMail({
      from: `"Ajit Kumar Saini" <${senderAddr}>`,
      to: email,
      subject: "Message received — Ajit Kumar Saini",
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
