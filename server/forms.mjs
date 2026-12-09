export const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function readSubmission(request) {
  if (request.method !== "POST")
    return Response.json(
      { error: "Method not allowed" },
      { status: 405, headers: { Allow: "POST" } },
    );
  const origin = request.headers.get("origin");
  if (origin !== new URL(request.url).origin)
    return Response.json({ error: "Origin rejected" }, { status: 403 });
  if (!request.headers.get("content-type")?.startsWith("application/json"))
    return Response.json({ error: "Expected JSON" }, { status: 415 });
  try {
    const raw = await request.text();
    if (raw.length > 16000) return Response.json({ error: "Request too large" }, { status: 413 });
    const value = JSON.parse(raw);
    if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error();
    if (value.website) return new Response(null, { status: 204 });
    return value;
  } catch {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }
}

export function providerUnavailable() {
  return Response.json({ error: "Service temporarily unavailable" }, { status: 503 });
}
