import { useEffect, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ProjectsExplorer } from "@/components/portfolio/ProjectsExplorer";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/heroes/PageHero";
import { getPublishedProjects } from "@/lib/portfolio";
import { Seo } from "@/lib/seo";
import { createBreadcrumbJsonLd, getProjectListItemJsonLd } from "@/lib/seo-jsonld";

export default function ProjectsPage(): React.ReactElement {
  const projects = useMemo(() => getPublishedProjects(), []);
  useEffect(() => {
    if (import.meta.env.DEV)
      console.table(
        projects.filter((project) => project.isSample).map(({ title, slug }) => ({ title, slug })),
      );
  }, [projects]);
  const [params, setParams] = useSearchParams();
  const filters = ["All", "AgriTech", "FinTech", "InsurTech", "AI Automation"];
  const selected = params.get("category") ?? "All";

  return (
    <>
      <Seo
        title="Projects"
        description="My software case studies and design concepts."
        path="/projects"
        jsonLd={[
          getProjectListItemJsonLd(),
          createBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Projects", path: "/projects" },
          ]),
        ]}
      />
      <PageHero
        layout="projects"
        eyebrow="Selected work"
        title="Case studies with the decisions left in"
        description="I keep the trade-offs in these write-ups, from API boundaries to the checks that catch a bad retry."
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Projects" }]}
        visual={
          <ul className="project-desk" aria-label="Featured project previews">
            {projects.slice(0, 3).map((project) => (
              <li key={project.slug}>
                <Link to={`/projects/${project.slug}`}>
                  <span className="block font-mono text-xs text-accent-cyan">
                    {project.categories[0]}
                  </span>
                  <span className="mt-1 block font-display font-semibold">{project.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        }
        footer={
          <div className="flex flex-wrap gap-2" role="group" aria-label="Project domain shortcuts">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                className="hero-chip"
                aria-pressed={selected === filter}
                onClick={() => {
                  const next = new URLSearchParams(params);
                  if (filter === "All") next.delete("category");
                  else next.set("category", filter);
                  setParams(next, { replace: true, preventScrollReset: true });
                }}
              >
                {filter === "AI Automation" ? "AI" : filter}
              </button>
            ))}
          </div>
        }
      />

      <Container>
        <div className="pb-20">
          <ProjectsExplorer />
          <p className="mt-10 max-w-2xl border-t border-line pt-5 text-xs leading-relaxed text-ink-faint">
            Employer and client work is described only at a level that respects confidentiality. No
            proprietary code, customer data, or internal architecture is published.
          </p>
        </div>
      </Container>
    </>
  );
}
