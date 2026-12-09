import { emailPattern, providerUnavailable, readSubmission } from "../server/forms.mjs";

export default {
  async fetch(request) {
    const value = await readSubmission(request);
    if (value instanceof Response) return value;
    const { name, email, subject, message } = value;
    if (
      typeof name !== "string" ||
      !name.trim() ||
      name.length > 100 ||
      typeof email !== "string" ||
      email.length > 254 ||
      !emailPattern.test(email) ||
      typeof subject !== "string" ||
      !subject.trim() ||
      subject.length > 150 ||
      typeof message !== "string" ||
      !message.trim() ||
      message.length > 6000
    ) {
      return Response.json({ error: "Invalid contact details" }, { status: 400 });
    }

    const { RESEND_API_KEY, CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL } = process.env;
    if (!RESEND_API_KEY || !CONTACT_FROM_EMAIL || !CONTACT_TO_EMAIL) return providerUnavailable();

    try {
      const upstream = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: CONTACT_FROM_EMAIL,
          to: [CONTACT_TO_EMAIL],
          reply_to: email,
          subject: `Portfolio: ${subject.replace(/[\r\n]/g, " ")}`,
          text: `From ${name} (${email})\n\n${message}`,
        }),
        signal: AbortSignal.timeout(7500),
      });
      return upstream.ok ? new Response(null, { status: 204 }) : providerUnavailable();
    } catch {
      return providerUnavailable();
    }
  },
};
