import nodemailer from "nodemailer";

const escapeHtml = (str = "") =>
  String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const createTransporter = () => {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS ? process.env.SMTP_PASS.replace(/\s+/g, "") : "";

  if (!host || !user || !pass || pass === "your_gmail_app_password") {
    return null;
  }

  return nodemailer.createTransport({
    host,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: { user, pass },
    connectionTimeout: 6000,
    greetingTimeout: 6000,
    socketTimeout: 8000,
  });
};

const wrapEmailShell = ({ badge, heading, bodyHtml, footerNote }) => `
  <div style="margin:0;padding:20px 12px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Inter,sans-serif;color:#111827;">
    <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:600px;margin:0 auto;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;">
      <tr>
        <td style="padding:18px 24px;border-bottom:1px solid #e2e8f0;">
          <table role="presentation" cellpadding="0" cellspacing="0" width="100%">
            <tr>
              <td style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:15px;font-weight:700;color:#111827;letter-spacing:-0.02em;">
                <span style="color:#0d9488;">&gt;</span> ajit&#8203;.dev
              </td>
              <td align="right">
                <span style="display:inline-block;padding:4px 10px;border-radius:6px;border:1px solid #99f6e4;color:#0f766e;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;letter-spacing:0.06em;text-transform:uppercase;">
                  ${badge}
                </span>
              </td>
            </tr>
          </table>
        </td>
      </tr>
      <tr>
        <td style="padding:24px;">
          <h1 style="margin:0 0 18px 0;font-size:20px;font-weight:600;line-height:1.3;color:#111827;">
            ${heading}
          </h1>
          ${bodyHtml}
        </td>
      </tr>
      <tr>
        <td style="padding:14px 24px;border-top:1px solid #e2e8f0;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;color:#64748b;letter-spacing:0.03em;">
          ${footerNote}
        </td>
      </tr>
    </table>
  </div>
`;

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
  const portfolioUrl = process.env.CLIENT_URL || "https://ajit-kumar-saini-portfolio.vercel.app/";

  const ownerHtml = wrapEmailShell({
    badge: "NEW INQUIRY",
    heading: `New message from ${safeName}`,
    bodyHtml: `
      <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom:20px;border:1px solid #e2e8f0;border-radius:8px;">
        <tr>
          <td style="padding:12px 16px;border-bottom:1px solid #e2e8f0;">
            <div style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:10px;color:#0d9488;text-transform:uppercase;letter-spacing:0.08em;margin-bottom:3px;">From</div>
            <div style="font-size:14px;color:#111827;font-weight:600;">${safeName}</div>
          </td>
        </tr>
        <tr>
          <td style="padding:12px 16px;border-bottom:1px solid #e2e8f0;">
            <div style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:10px;color:#0d9488;text-transform:uppercase;letter-spacing:0.08em;margin-bottom:3px;">Email</div>
            <div style="font-size:14px;color:#334155;">
              <a href="mailto:${safeEmail}" style="color:#0d9488;text-decoration:none;">${safeEmail}</a>
            </div>
          </td>
        </tr>
        <tr>
          <td style="padding:12px 16px;">
            <div style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:10px;color:#0d9488;text-transform:uppercase;letter-spacing:0.08em;margin-bottom:3px;">Subject · Received</div>
            <div style="font-size:14px;color:#334155;">${safeSubject} &nbsp;·&nbsp; <span style="color:#64748b;">${timestamp} IST</span></div>
          </td>
        </tr>
      </table>

      <div style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;color:#0d9488;text-transform:uppercase;letter-spacing:0.08em;margin-bottom:8px;">Message</div>
      <div style="border:1px solid #e2e8f0;border-left:3px solid #14b8a6;border-radius:8px;padding:14px 16px;font-size:14px;line-height:1.65;color:#1e293b;margin-bottom:22px;">
        ${safeMessage}
      </div>

      <table role="presentation" cellpadding="0" cellspacing="0">
        <tr>
          <td style="padding-right:10px;">
            <a href="${replyUrl}" target="_blank" rel="noopener noreferrer" style="display:inline-block;padding:10px 18px;background-color:#14b8a6;color:#ffffff;font-weight:600;font-size:13px;border-radius:6px;text-decoration:none;">
              Reply via Gmail ↗
            </a>
          </td>
          <td>
            <a href="${portfolioUrl.replace(/\/$/, "")}/admin" target="_blank" rel="noopener noreferrer" style="display:inline-block;padding:10px 16px;border:1px solid #cbd5e1;color:#111827;font-weight:500;font-size:13px;border-radius:6px;text-decoration:none;">
              Open Admin Console ↗
            </a>
          </td>
        </tr>
      </table>
    `,
    footerNote: "PORTFOLIO CONTACT DISPATCH · AJIT.DEV",
  });

  const senderHtml = wrapEmailShell({
    badge: "MESSAGE RECEIVED",
    heading: `Hi ${safeName}, thanks for reaching out!`,
    bodyHtml: `
      <p style="margin:0 0 16px 0;font-size:14px;line-height:1.7;color:#334155;">
        I&apos;ve received your message regarding <strong style="color:#111827;">${safeSubject}</strong> and will get back to you as soon as possible.
      </p>

      <div style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;color:#0d9488;text-transform:uppercase;letter-spacing:0.08em;margin-bottom:8px;">Your Message Copy</div>
      <div style="border:1px solid #e2e8f0;border-left:3px solid #14b8a6;border-radius:8px;padding:14px 16px;font-size:13px;line-height:1.6;color:#475569;margin-bottom:22px;">
        ${safeMessage}
      </div>

      <div style="padding-top:16px;border-top:1px solid #e2e8f0;">
        <div style="font-size:14px;font-weight:600;color:#111827;margin-bottom:2px;">Ajit Kumar Saini</div>
        <div style="font-size:12px;color:#64748b;margin-bottom:10px;">Full-Stack Developer &amp; Competitive Programmer</div>
        <div style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;">
          <a href="${portfolioUrl}" style="color:#0d9488;text-decoration:none;margin-right:14px;">Portfolio ↗</a>
          <a href="https://github.com/ajitkumarsaini02" style="color:#0d9488;text-decoration:none;margin-right:14px;">GitHub ↗</a>
          <a href="https://www.linkedin.com/in/ajit-kumar-saini-74340932b/" style="color:#0d9488;text-decoration:none;">LinkedIn ↗</a>
        </div>
      </div>
    `,
    footerNote: "AUTO-CONFIRMATION · AJIT KUMAR SAINI",
  });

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
