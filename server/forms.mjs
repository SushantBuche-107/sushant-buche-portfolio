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
  if (
    request.headers.get("content-type")?.split(";", 1)[0].trim().toLowerCase() !==
    "application/json"
  )
    return Response.json({ error: "Expected JSON" }, { status: 415 });
  try {
    const maxBytes = 16000;
    const reader = request.body?.getReader();
    if (!reader) throw new Error("Missing request body");
    const decoder = new TextDecoder("utf-8", { fatal: true });
    let size = 0;
    let raw = "";
    try {
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        size += value.byteLength;
        if (size > maxBytes) {
          void reader.cancel().catch(() => undefined);
          return Response.json({ error: "Request too large" }, { status: 413 });
        }
        raw += decoder.decode(value, { stream: true });
      }
      raw += decoder.decode();
    } finally {
      reader.releaseLock();
    }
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
