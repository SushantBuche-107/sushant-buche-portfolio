import { useState } from "react";
import { useLocation } from "react-router-dom";
import { PageHero } from "@/components/heroes/PageHero";
import { ActionLink } from "@/components/ui/button";
import { Seo } from "@/lib/seo";

export default function NotFoundPage(): React.ReactElement {
  const location = useLocation();
  const [flipped, setFlipped] = useState(false);
  return (
    <>
      <Seo
        title="Page not found"
        description="Return home or find another project."
        path={location.pathname}
        noindex
      />
      <PageHero
        layout="not-found"
        eyebrow="Error 404"
        title="This page is not part of the current map."
        description="I may have moved this page. Projects and field notes are still in their usual spots."
        visual={
          <div className="latest-sheet">
            <svg
              aria-hidden="true"
              viewBox="0 0 200 95"
              width="200"
              height="95"
              fill="none"
              className="mx-auto text-accent-cyan"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path d="M12 70Q54 19 92 50T176 30" strokeDasharray="5 7" />
              {flipped ? <path d="m165 28 7 9 16-18" /> : <path d="m170 21 16 16m0-16-16 16" />}
            </svg>
            <button
              type="button"
              className="hero-chip"
              onClick={() => setFlipped((value) => !value)}
            >
              Check the map
            </button>
            <p className="mt-2 min-h-6 text-sm text-ink-muted" role="status">
              {flipped ? "Found a trail back home." : "One trail ends here."}
            </p>
          </div>
        }
      >
        <div className="flex flex-wrap gap-3">
          <ActionLink to="/" size="lg">
            Back to home
          </ActionLink>
          <ActionLink to="/projects" variant="secondary" size="lg">
            Explore projects
          </ActionLink>
        </div>
      </PageHero>
    </>
  );
}
