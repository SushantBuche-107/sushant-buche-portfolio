import { useState } from "react";
import { Button } from "@/components/ui/button";

export function Newsletter(): React.ReactElement {
  const [status, setStatus] = useState("");
  const [pending, setPending] = useState(false);
  const enabled = Boolean(import.meta.env.VITE_NEWSLETTER_ENABLED === "true");
  return (
    <form
      className="surface-card rounded-2xl p-5"
      onSubmit={async (event) => {
        event.preventDefault();
        const form = event.currentTarget;
        setPending(true);
        setStatus("");
        try {
          const response = await fetch("/api/subscribe", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(Object.fromEntries(new FormData(form))),
            signal: AbortSignal.timeout(10000),
          });
          if (!response.ok) throw new Error("Signup failed");
          form.reset();
          setStatus("Check your inbox for a confirmation link.");
        } catch {
          setStatus("Signup is temporarily unavailable. Try again later or use RSS.");
        } finally {
          setPending(false);
        }
      }}
    >
      <h2 className="text-display-sm">Get field notes by email</h2>
      <p className="mt-2 text-sm text-ink-muted">
        {enabled
          ? "Subscribe for new tutorials. Confirm your subscription by email."
          : "Email signup is coming soon. Follow the RSS feed for new posts."}
      </p>
      <label className="mt-4 block text-sm font-medium" htmlFor="newsletter-email">
        Email address
      </label>
      <input
        className="mt-2 min-h-11 w-full rounded-lg border border-line-strong bg-background px-3"
        id="newsletter-email"
        name="email"
        type="email"
        autoComplete="email"
        maxLength={254}
        required
        disabled={!enabled}
      />
      <div hidden>
        <label htmlFor="newsletter-website">Website</label>
        <input id="newsletter-website" name="website" autoComplete="off" tabIndex={-1} />
      </div>
      <Button className="mt-3" type="submit" disabled={!enabled || pending}>
        {pending ? "Subscribing…" : "Subscribe"}
      </Button>
      <p className="mt-2 text-sm" role="status">
        {status}
      </p>
    </form>
  );
}
