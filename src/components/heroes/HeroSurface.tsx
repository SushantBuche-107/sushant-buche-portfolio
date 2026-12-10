import { useRef, type ComponentPropsWithoutRef } from "react";
import { InteractiveGridPattern } from "@/components/heroes/vendor/interactive-grid-pattern";
import { cn } from "@/lib/cn";
import "@/styles/hero-surface.css";

const grid = [24, 12] as const;

export function HeroSurface({
  as: Tag = "header",
  className,
  children,
  ...props
}: ComponentPropsWithoutRef<"header"> & { as?: "section" | "header" }): React.ReactElement {
  const tracksPointer = useRef<MediaQueryList | null>(null);
  return (
    <Tag
      {...props}
      className={cn("hero-surface", className)}
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse") return;
        tracksPointer.current ??= window.matchMedia(
          "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
        );
        if (!tracksPointer.current.matches) return;
        const surface = event.currentTarget;
        const box = surface.getBoundingClientRect();
        surface.style.setProperty("--hero-pointer-x", `${event.clientX - box.left}px`);
        surface.style.setProperty("--hero-pointer-y", `${event.clientY - box.top}px`);
        surface.dataset.pointer = "active";
      }}
      onPointerLeave={(event) => {
        delete event.currentTarget.dataset.pointer;
      }}
    >
      <div className="hero-grid-layer" aria-hidden="true">
        <InteractiveGridPattern squares={[...grid]} className="hero-grid-field" />
      </div>
      <div className="relative">{children}</div>
    </Tag>
  );
}
