// @vitest-environment node
import { afterEach, expect, it, vi } from "vitest";
import contact from "../api/contact.mjs";
import newsletter from "../api/subscribe.mjs";

const origin = "https://portfolio.example";
const body = {
  name: "Test User",
  email: "test@example.com",
  subject: "Test inquiry",
  message: "Synthetic integration test.",
};
const request = (data, sender = origin) =>
  new Request(`${origin}/api/form`, {
    method: "POST",
    headers: { Origin: sender, "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

it("validates origin, rejects bad inputs, and drops honeypots without contacting a provider", async () => {
  const provider = vi.fn();
  vi.stubGlobal("fetch", provider);
  expect((await contact.fetch(request(body, "https://other.example"))).status).toBe(403);
  expect((await contact.fetch(request({ ...body, email: "invalid" }))).status).toBe(400);
  expect((await newsletter.fetch(request({ email: "invalid" }))).status).toBe(400);
  for (const handler of [contact, newsletter]) {
    expect((await handler.fetch(request({ ...body, website: "bot" }))).status).toBe(204);
  }
  expect((await contact.fetch(request({ ...body, message: "é".repeat(9000) }))).status).toBe(413);
  expect(provider).not.toHaveBeenCalled();
});

it("handles provider success and failure for contact and newsletter", async () => {
  for (const [name, value] of Object.entries({
    RESEND_API_KEY: "test",
    CONTACT_FROM_EMAIL: "from@example.com",
    CONTACT_TO_EMAIL: "to@example.com",
    BREVO_API_KEY: "test",
    BREVO_LIST_ID: "1",
    BREVO_DOI_TEMPLATE_ID: "2",
  }))
    vi.stubEnv(name, value);
  const fetch = vi
    .fn()
    .mockResolvedValueOnce(new Response(null, { status: 201 }))
    .mockResolvedValueOnce(new Response(null, { status: 429 }))
    .mockResolvedValueOnce(new Response(null, { status: 201 }))
    .mockRejectedValueOnce(new Error("offline"));
  vi.stubGlobal("fetch", fetch);
  for (const handler of [contact, newsletter]) {
    expect((await handler.fetch(request(body))).status).toBe(204);
    expect((await handler.fetch(request(body))).status).toBe(503);
  }
  expect(fetch).toHaveBeenCalledTimes(4);
});
