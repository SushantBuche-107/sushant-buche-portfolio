import { HeroSurface } from "@/components/heroes/HeroSurface";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/container";
import { Breadcrumbs, type BreadcrumbItem } from "@/components/ui/breadcrumbs";
import "@/styles/page-heroes.css";

type HeroLayout =
  "projects" | "blog" | "experience" | "skills" | "about" | "contact" | "article" | "not-found";

export function PageHero({
  layout,
  title,
  eyebrow,
  description,
  breadcrumbs,
  visual,
  children,
  footer,
}: {
  layout: HeroLayout;
  title: string;
  eyebrow?: string;
  description?: string;
  breadcrumbs?: BreadcrumbItem[];
  visual?: ReactNode;
  children?: ReactNode;
  footer?: ReactNode;
}): React.ReactElement {
  return (
    <HeroSurface className={`page-hero page-hero--${layout} no-print`} aria-labelledby="page-title">
      <Container>
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} className="mb-6" />}
        <div className="page-hero-layout">
          <div className="page-hero-copy min-w-0">
            {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
            <h1 id="page-title" className="text-display-lg">
              {title}
            </h1>
            {description && (
              <p className="page-hero-description mt-4 max-w-[58ch] text-ink-muted">
                {description}
              </p>
            )}
            {children && <div className="mt-6">{children}</div>}
          </div>
          {visual && <div className="page-hero-visual min-w-0">{visual}</div>}
        </div>
        {footer && <div className="mt-6">{footer}</div>}
      </Container>
    </HeroSurface>
  );
}
