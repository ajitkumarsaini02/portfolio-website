import { wrapEmailShell } from "./emailShell.js";

const buildOwnerEmailHtml = ({
  safeName,
  safeEmail,
  safeSubject,
  safeMessage,
  timestamp,
  replyUrl,
  portfolioUrl,
}) =>
  wrapEmailShell({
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

const buildSenderEmailHtml = ({
  safeName,
  safeSubject,
  safeMessage,
  portfolioUrl,
}) =>
  wrapEmailShell({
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
          <a href="https://www.linkedin.com/in/ajit-kumar-saini/" style="color:#0d9488;text-decoration:none;">LinkedIn ↗</a>
        </div>
      </div>
    `,
    footerNote: "AUTO-CONFIRMATION · AJIT KUMAR SAINI",
  });

export { buildOwnerEmailHtml, buildSenderEmailHtml };
