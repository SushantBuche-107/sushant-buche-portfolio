import { ArrowDown, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { HeroSurface } from "@/components/heroes/HeroSurface";
import { ActionLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { completedExperienceYears } from "@/lib/career-duration";
import { getPersonalProfile, getVisibleExperience } from "@/lib/portfolio";
import { playClick } from "@/lib/preferences";
import "@/styles/home-hero.css";

const interests = ["AgriTech", "FinTech", "InsurTech", "AI automation"];

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

export function Hero(): React.ReactElement {
  const personal = getPersonalProfile();
  const years = completedExperienceYears(getVisibleExperience().map((role) => role.startDate));
  const reducedMotion = usePrefersReducedMotion();
  const [interest, setInterest] = useState(0);
  const [surprise, setSurprise] = useState(false);
  const [greeting] = useState(getGreeting);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setInterest((current) => (current + 1) % interests.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  useEffect(() => {
    const sequence = [
      "ArrowUp",
      "ArrowUp",
      "ArrowDown",
      "ArrowDown",
      "ArrowLeft",
      "ArrowRight",
      "ArrowLeft",
      "ArrowRight",
      "b",
      "a",
    ];
    let index = 0;
    const onKey = (event: KeyboardEvent): void => {
      if (
        event.target instanceof HTMLElement &&
        event.target.closest("input,textarea,select,[contenteditable]")
      )
        return;
      index = event.key === sequence[index] ? index + 1 : Number(event.key === sequence[0]);
      if (index === sequence.length) {
        setSurprise(true);
        index = 0;
      }
    };
    if (import.meta.env.DEV) console.info("Workshop note: ↑ ↑ ↓ ↓ ← → ← → B A");
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <HeroSurface as="section" className="home-hero" aria-labelledby="hero-heading">
      <Container>
        <div className="home-hero-layout">
          <div className="min-w-0">
            <p className="eyebrow text-accent-cyan">{greeting}</p>
            <h1 id="hero-heading" className="home-hero-title mt-4 text-display-xl">
              I’m <span className="ink-underline">Sushant Buche.</span>
              <span className="block text-ink-muted">Full-stack .NET developer.</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink-muted">
              {years !== undefined && years > 0
                ? `I have ${years}+ years of experience building APIs and web apps for healthcare and insurance.`
                : "I build APIs and web apps for healthcare and insurance."}
            </p>
            <p className="mt-3 min-h-6 text-sm text-accent-cyan">
              <span className="sr-only">I’m exploring {interests.join(", ")}.</span>
              <span aria-hidden="true">
                On my workbench ·{" "}
                <strong key={interest} className="workbench-interest">
                  {interests[reducedMotion ? 0 : interest]}
                </strong>
              </span>
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ActionLink to="/projects" size="lg" className="spring-button" onClick={playClick}>
                View projects <ArrowRight size={18} aria-hidden="true" />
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
            <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-ink-muted">
              {personal.availability.show && (
                <span className="workbench-sticker">{personal.availability.label}</span>
              )}
              <span>{personal.location}</span>
              <ActionLink to="/contact" size="sm" variant="ghost">
                Contact
              </ActionLink>
              <ActionLink to="/resume" size="sm" variant="ghost">
                View resume
              </ActionLink>
            </div>
            <a
              className="hero-scroll-cue mt-6 inline-flex min-h-11 items-center gap-2 text-sm text-ink-muted"
              href="#selected-work-heading"
            >
              <ArrowDown size={17} aria-hidden="true" /> Selected work
            </a>
            {surprise && (
              <p role="status" className="text-sm text-accent-cyan">
                You found my workshop shortcut.
              </p>
            )}
          </div>
          {personal.profileImage && (
            <figure className="hero-portrait">
              <img
                src={personal.profileImage}
                alt={`Portrait of ${personal.name}`}
                width="720"
                height="720"
                decoding="async"
              />
            </figure>
          )}
        </div>
      </Container>
    </HeroSurface>
  );
}
