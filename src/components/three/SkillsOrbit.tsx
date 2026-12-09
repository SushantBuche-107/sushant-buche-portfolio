import { lazy, Suspense, useState } from "react";
import { SceneErrorBoundary } from "@/components/three/SceneErrorBoundary";
import { useIntersection } from "@/hooks/useIntersection";
import { useSpatialExperience } from "@/hooks/useSpatialExperience";

const Scene = lazy(() => import("@/components/three/SkillsOrbitScene"));
const groups = [
  ["Frontend", "Angular · React · TypeScript"],
  ["Backend", "C# · .NET · ASP.NET Core"],
  ["Databases", "SQL Server · Redis · MongoDB"],
  ["Cloud", "AWS EC2 · Azure · Docker"],
  ["AI tooling", "OpenAI APIs · Python · FAISS"],
  ["Practices", "Testing · CI/CD · Accessible UI"],
] as const;

export function SkillsOrbit(): React.ReactElement {
  const [focus, setFocus] = useState(0);
  const enabled = useSpatialExperience();
  const { ref, inView } = useIntersection<HTMLDivElement>("0px");
  const fallback = (
    <div className="grid h-full place-items-center">
      <span className="grid h-32 w-32 place-items-center rounded-full border-4 border-double border-accent-cyan bg-surface text-center font-display text-lg text-ink shadow-lg">
        {groups[focus][0]}
      </span>
    </div>
  );
  return (
    <section
      className="surface-card mb-10 grid items-center gap-4 rounded-3xl p-5 sm:grid-cols-2"
      aria-label="Technology orbit"
    >
      <div className="hero-stage h-56" ref={ref}>
        {enabled ? (
          <SceneErrorBoundary fallback={fallback}>
            <Suspense fallback={fallback}>
              <Scene focus={focus} active={inView} />
            </Suspense>
          </SceneErrorBoundary>
        ) : (
          fallback
        )}
      </div>
      <div>
        <h2 className="text-display-sm">My toolkit</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {groups.map(([label], index) => (
            <button
              key={label}
              type="button"
              aria-pressed={focus === index}
              onClick={() => setFocus(index)}
              className="rounded-full border border-line-strong px-3 py-2 text-sm aria-pressed:bg-accent-cyan aria-pressed:text-background"
            >
              {label}
            </button>
          ))}
        </div>
        <p aria-live="polite" className="mt-4 text-ink-muted">
          {groups[focus][1]}
        </p>
      </div>
    </section>
  );
}
