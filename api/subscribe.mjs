import { emailPattern, providerUnavailable, readSubmission } from "../server/forms.mjs";

export default {
  async fetch(request) {
    const value = await readSubmission(request);
    if (value instanceof Response) return value;
    const email = typeof value.email === "string" ? value.email.trim() : "";
    if (email.length > 254 || !emailPattern.test(email))
      return Response.json({ error: "Invalid email" }, { status: 400 });

    const { BREVO_API_KEY, BREVO_LIST_ID, BREVO_DOI_TEMPLATE_ID } = process.env;
    const list = Number(BREVO_LIST_ID);
    const template = Number(BREVO_DOI_TEMPLATE_ID);
    if (
      !BREVO_API_KEY ||
      !Number.isInteger(list) ||
      list < 1 ||
      !Number.isInteger(template) ||
      template < 1
    )
      return providerUnavailable();

    try {
      const upstream = await fetch("https://api.brevo.com/v3/contacts/doubleOptinConfirmation", {
        method: "POST",
        headers: { "api-key": BREVO_API_KEY, "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          includeListIds: [list],
          templateId: template,
          redirectionUrl: new URL("/blog", request.url).href,
        }),
        signal: AbortSignal.timeout(7500),
      });
      return upstream.ok ? new Response(null, { status: 204 }) : providerUnavailable();
    } catch {
      return providerUnavailable();
    }
  },
};
