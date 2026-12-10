import { ResumeView } from "@/components/portfolio/ResumeView";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { getPersonalProfile } from "@/lib/portfolio";

export default function ResumePage(): React.ReactElement {
  const personal = getPersonalProfile();

  return (
    <>
      <PageHeader
        eyebrow="Resume"
        title={`${personal.name} — ${personal.title}`}
        description="A current, print-ready overview of my experience, technical focus, and selected project work. Use Print / Save as PDF for a copy generated from this page."
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Resume" }]}
        className="no-print"
      />

      <Container>
        <div className="pb-20">
          <ResumeView />
        </div>
      </Container>
    </>
  );
}
