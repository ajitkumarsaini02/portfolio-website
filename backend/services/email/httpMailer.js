const sendViaBrevo = async ({
  fromName,
  fromEmail,
  to,
  replyTo,
  subject,
  html,
}) => {
  const apiKey = process.env.BREVO_API_KEY;
  if (!apiKey) return null;
  const res = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: { "Content-Type": "application/json", "api-key": apiKey },
    body: JSON.stringify({
      sender: { name: fromName, email: fromEmail },
      to: [{ email: to }],
      ...(replyTo ? { replyTo: { email: replyTo } } : {}),
      subject,
      htmlContent: html,
    }),
  });
  if (!res.ok)
    throw new Error(
      `Brevo API error (${res.status}): ${await res.text().catch(() => res.statusText)}`,
    );
  return { mode: "sent_brevo" };
};

const sendViaResend = async ({
  fromName,
  fromEmail,
  to,
  replyTo,
  subject,
  html,
}) => {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return null;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      from: `${fromName} <${process.env.RESEND_FROM || fromEmail}>`,
      to: [to],
      ...(replyTo ? { reply_to: replyTo } : {}),
      subject,
      html,
    }),
  });
  if (!res.ok)
    throw new Error(
      `Resend API error (${res.status}): ${await res.text().catch(() => res.statusText)}`,
    );
  return { mode: "sent_resend" };
};

const sendViaGasWebhook = async ({ fromName, to, replyTo, subject, html }) => {
  const url = process.env.GAS_MAIL_WEBHOOK;
  if (!url) return null;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ fromName, to, replyTo, subject, html }),
  });
  if (!res.ok) throw new Error(`GAS webhook error (${res.status})`);
  return { mode: "sent_gas" };
};

const sendViaHttpApi = async (payload) => {
  if (process.env.GAS_MAIL_WEBHOOK) return sendViaGasWebhook(payload);
  if (process.env.BREVO_API_KEY) return sendViaBrevo(payload);
  if (process.env.RESEND_API_KEY) return sendViaResend(payload);
  return null;
};

export { sendViaHttpApi };
