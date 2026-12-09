import { ArrowRight, MapPin } from "lucide-react";
import { HeroVisual } from "@/components/three/HeroVisual";
import { ActionLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { getPersonalProfile } from "@/lib/portfolio";
import { playClick } from "@/lib/preferences";

export function Hero(): React.ReactElement {
  const personal = getPersonalProfile();
  return (
    <section aria-labelledby="hero-heading">
      <Container>
        <div className="grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1.1fr_1fr] lg:py-20">
          <div>
            <p className="font-mono text-sm font-medium text-accent-cyan">Hi, I’m Sushant 👋</p>
            <h1 id="hero-heading" className="mt-5 text-display-xl">
              I build software for <span className="text-accent">messy, real-world workflows.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted">
              {personal.shortBio}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ActionLink to="/projects" size="lg" className="spring-button" onClick={playClick}>
                Explore My Work <ArrowRight size={18} aria-hidden="true" />
              </ActionLink>
              <ActionLink
                to="/blog"
                variant="outline"
                size="lg"
                className="spring-button"
                onClick={playClick}
              >
                Read the blog
              </ActionLink>
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-4 text-sm text-ink-muted">
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={17} aria-hidden="true" />
                {personal.location}
              </span>
              {personal.availability.show && (
                <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-success">
                  <span className="h-2 w-2 rounded-full bg-success" aria-hidden="true" />
                  {personal.availability.label}
                </span>
              )}
            </div>
          </div>
          <HeroVisual />
        </div>
      </Container>
    </section>
  );
}
