import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  FileText,
  Mail,
  MessageSquareOff,
} from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";
import { SocialLinks } from "@/components/portfolio/SocialLinks";
import { ActionLink } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/heroes/PageHero";
import {
  getContactChannels,
  getContactConfig,
  getContactEndpoint,
  getEffectiveContactMode,
  getPersonalProfile,
  getResumeUrl,
} from "@/lib/portfolio";
import { Seo } from "@/lib/seo";
import { createBreadcrumbJsonLd } from "@/lib/seo-jsonld";

export default function ContactPage(): React.ReactElement {
  const contact = getContactConfig();
  const channels = getContactChannels();
  const mode = getEffectiveContactMode();
  const endpoint = getContactEndpoint();
  const personal = getPersonalProfile();
  const resume = getResumeUrl();
  const isFormAvailable = mode === "endpoint" || mode === "mailto";

  return (
    <>
      <Seo
        title="Contact"
        description="Contact Sushant Buche for roles, technical collaborations, and engineering conversations."
        path="/contact"
        jsonLd={createBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />

      <PageHero
        layout="contact"
        eyebrow="Contact"
        title="Start a conversation"
        description="Send me a role, a project brief, or the question you got stuck on. A few lines of context help me reply."
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Contact" }]}
      >
        {channels.email && (
          <a
            className="block break-all font-display text-display-sm text-accent-cyan underline underline-offset-4"
            href={`mailto:${channels.email}`}
          >
            {channels.email}
          </a>
        )}
        <p className="mt-3 text-sm text-ink-muted">I reply by email when I’m back at my desk.</p>
        {channels.bookingUrl ? (
          <ActionLink href={channels.bookingUrl} className="mt-4">
            Book a call
          </ActionLink>
        ) : (
          <a
            className="mt-4 inline-flex min-h-11 items-center text-accent-cyan underline underline-offset-4"
            href="#contact-details"
          >
            Send a message to arrange a call
          </a>
        )}
      </PageHero>

      <Container>
        <div className="grid gap-10 pb-20 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-14">
          <div id="contact-details" className="min-w-0">
            {isFormAvailable ? (
              <ContactForm
                mode={mode}
                endpoint={endpoint}
                email={channels.email}
                successMessage={
                  mode === "endpoint"
                    ? "Thanks for writing. Your message was sent."
                    : contact.successMessage
                }
                formIntro={
                  mode === "endpoint"
                    ? "Tell me a little about what you have in mind."
                    : contact.formIntro
                }
                privacyNote={
                  mode === "endpoint"
                    ? "I use your email address to reply to this message."
                    : contact.privacyNote
                }
              />
            ) : (
              <div className="surface-card rounded-2xl p-6 sm:p-8">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-line-strong bg-white/[0.04] text-accent-cyan">
                  <MessageSquareOff className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="mt-4 text-xl font-semibold text-ink">
                  Direct contact is not available yet
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-muted">
                  {contact.notice}
                </p>
                {contact.responseNote ? (
                  <p className="mt-3 max-w-xl text-xs leading-relaxed text-ink-faint">
                    {contact.responseNote}
                  </p>
                ) : null}

                <div className="mt-6 flex flex-wrap gap-2">
                  <ActionLink to="/resume" variant="secondary" size="sm">
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    View resume
                  </ActionLink>
                  <ActionLink to="/projects" variant="outline" size="sm">
                    Explore projects
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </ActionLink>
                </div>
              </div>
            )}
          </div>

          <aside className="space-y-4">
            <Card className="p-5">
              <h2 className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-ink-faint">
                Direct channels
              </h2>

              {channels.hasAny ? (
                <div className="mt-4 space-y-3">
                  {channels.email ? (
                    <div>
                      <p className="text-[0.68rem] text-ink-faint">Email</p>
                      <div className="mt-1 flex flex-wrap items-center gap-2">
                        <a
                          href={`mailto:${channels.email}`}
                          className="inline-flex items-center gap-1.5 rounded-sm text-sm text-ink transition-colors hover:text-accent-cyan"
                        >
                          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                          {channels.email}
                        </a>
                        <CopyButton text={channels.email} label="Copy email" copiedLabel="Copied" />
                      </div>
                    </div>
                  ) : null}

                  {channels.phone ? (
                    <div>
                      <p className="text-[0.68rem] text-ink-faint">Phone</p>
                      <p className="mt-1 text-sm text-ink">{channels.phone}</p>
                    </div>
                  ) : null}

                  {resume ? (
                    <ActionLink href={resume} download variant="outline" size="sm">
                      <FileText size={16} aria-hidden="true" /> Download resume
                    </ActionLink>
                  ) : (
                    <ActionLink to="/resume" variant="outline" size="sm">
                      View printable resume
                    </ActionLink>
                  )}
                  {channels.bookingUrl ? (
                    <ActionLink
                      href={channels.bookingUrl}
                      variant="outline"
                      size="sm"
                      className="mt-1"
                    >
                      <CalendarClock className="h-3.5 w-3.5" aria-hidden="true" />
                      Book a call
                    </ActionLink>
                  ) : (
                    <p className="text-xs text-ink-muted">[ADD: public booking link]</p>
                  )}

                  {!channels.socials.some(({ key }) => key === "naukri") && (
                    <p className="text-xs text-ink-muted">[ADD: public Naukri profile link]</p>
                  )}
                  {channels.socials.length > 0 ? (
                    <div className="border-t border-line pt-3">
                      <p className="text-[0.68rem] text-ink-faint">Profiles</p>
                      <SocialLinks links={channels.socials} className="mt-2" />
                    </div>
                  ) : null}
                </div>
              ) : (
                <p className="mt-3 text-xs leading-relaxed text-ink-muted">
                  No public contact channel has been configured yet. This is intentional: the site
                  does not present placeholder links or a form that cannot deliver a message.
                </p>
              )}
            </Card>

            <Card className="p-5">
              <h2 className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-ink-faint">
                Location
              </h2>
              <p className="mt-3 text-sm text-ink">{personal.location}</p>
              <p className="text-xs text-ink-faint">{personal.timezone}</p>
            </Card>

            <Card className="p-5">
              <h2 className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-ink-faint">
                Good fit
              </h2>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-ink-muted">
                <li className="flex gap-2">
                  <CheckCircle2
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success"
                    aria-hidden="true"
                  />
                  Full-stack .NET and backend engineering roles
                </li>
                <li className="flex gap-2">
                  <CheckCircle2
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success"
                    aria-hidden="true"
                  />
                  API, data, and integration-heavy product work
                </li>
                <li className="flex gap-2">
                  <CheckCircle2
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success"
                    aria-hidden="true"
                  />
                  Technical conversations about architecture and delivery
                </li>
              </ul>
            </Card>
          </aside>
        </div>
      </Container>
    </>
  );
}
