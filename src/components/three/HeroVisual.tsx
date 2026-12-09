import { lazy, Suspense, useState } from "react";
import { SceneErrorBoundary } from "@/components/three/SceneErrorBoundary";
import { useDeferredMount } from "@/hooks/useDeferredMount";
import { useIntersection } from "@/hooks/useIntersection";
import { useSpatialExperience } from "@/hooks/useSpatialExperience";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useTheme } from "@/lib/preferences";

const HeroScene = lazy(() => import("@/components/three/HeroScene"));

export function HeroVisual(): React.ReactElement {
  const capable = useSpatialExperience();
  const deferred = useDeferredMount(400);
  const [painted, setPainted] = useState(false);
  const [wave, setWave] = useState(0);
  const reducedMotion = usePrefersReducedMotion();
  const dark = useTheme() === "dark";
  const { ref, inView } = useIntersection<HTMLDivElement>("0px");
  const showScene = capable && deferred;
  const fallback = (
    <div className="workspace-paper absolute inset-0 grid place-items-center">
      <div aria-hidden="true" className="workspace-grid absolute inset-0" />
      <span
        className="absolute left-[13%] top-[18%] rotate-[-12deg] rounded-2xl bg-surface p-4 font-mono text-xl text-accent-cyan shadow-lg"
        aria-hidden="true"
      >
        &lt;/&gt;
      </span>
      <span
        className="absolute bottom-[17%] right-[13%] rotate-12 rounded-full bg-surface px-5 py-3 text-2xl text-accent shadow-lg"
        aria-hidden="true"
      >
        ₹
      </span>
      <span
        className="absolute bottom-[15%] left-[14%] rounded-xl bg-surface px-3 py-2 text-xl shadow-lg"
        aria-hidden="true"
      >
        <svg
          width="23"
          height="23"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M12 22V4m0 6C6 9 5 5 5 5s5 0 7 5m0 6c-6-1-7-5-7-5s5 0 7 5m0-4c6-1 7-5 7-5s-5 0-7 5m0 6c6-1 7-5 7-5s-5 0-7 5" />
        </svg>
      </span>
      <span
        className="absolute right-[9%] top-[39%] rounded-xl bg-surface px-3 py-2 text-xl text-accent-cyan shadow-lg"
        aria-hidden="true"
      >
        ✓
      </span>
      <img
        src="/profile/sushant-buche.webp"
        key={wave}
        alt=""
        loading="lazy"
        decoding="async"
        width="720"
        height="720"
        className={`aspect-square relative w-[47%] rounded-[38%] border-8 border-surface object-cover shadow-xl ${wave && !reducedMotion ? "workspace-salute" : ""}`}
      />
      <span className="absolute right-[14%] top-[16%] text-3xl" aria-hidden="true">
        {dark ? "☾" : "☀"}
      </span>
    </div>
  );

  return (
    <figure>
      <div
        ref={ref}
        className="hero-stage relative aspect-square w-full"
        role="img"
        aria-label="Sushant’s workspace, with symbols for code, agriculture, finance, and insurance"
      >
        {fallback}
        {showScene && (
          <div
            className={`absolute inset-0 ${painted ? "bg-[rgb(var(--rgb-subtle))]" : "opacity-0"}`}
            data-scene-painted={painted}
          >
            <SceneErrorBoundary fallback={fallback}>
              <Suspense fallback={null}>
                <HeroScene
                  dark={dark}
                  active={inView}
                  wave={wave}
                  onReady={() => setPainted(true)}
                />
              </Suspense>
            </SceneErrorBoundary>
          </div>
        )}
        <span
          aria-hidden="true"
          className="workspace-note pointer-events-none font-mono text-xs text-accent-cyan"
        >
          SB / workbench
        </span>
      </div>
      <figcaption className="mt-3 text-center text-sm text-ink-faint">
        <button
          type="button"
          onClick={() => setWave((value) => value + 1)}
          className="min-h-11 px-3 text-accent-cyan underline underline-offset-4"
        >
          Say hello to the mascot
        </button>
        <span className="sr-only" role="status">
          {wave > 0 ? "The mascot says hello." : ""}
        </span>
      </figcaption>
    </figure>
  );
}
