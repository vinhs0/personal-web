import type { Metadata } from "next";

import { FlipCard } from "@/app/_components/flip-card";
import {
  ButtonLink,
  PageHeader,
  SectionTitle,
  sectionClass,
} from "@/app/_components/portfolio-ui";
import { TiltCard } from "@/app/_components/tilt-card";
import { aboutIntro, services, team, values } from "@/app/_lib/portfolio-content";

export const metadata: Metadata = {
  title: "About Us",
  description: "Who we are, what we value, and how we work.",
};

const cardSurface =
  "rounded-3xl border border-line bg-[linear-gradient(160deg,var(--card-from),var(--card-to))]";

export default function AboutPage() {
  return (
    <>
      <PageHeader {...aboutIntro} />

      <section aria-labelledby="values-heading" className={`${sectionClass} py-12 lg:py-16`}>
        <SectionTitle id="values-heading" eyebrow="What we value" title="How we like to work." />
        <p className="mt-4 font-mono text-xs text-muted">Tap a card to flip it.</p>
        <ul className="mt-8 grid gap-6 md:grid-cols-3">
          {values.map((value, index) => (
            <li key={value.title}>
              <FlipCard
                front={
                  <span className="flex min-h-48 flex-col justify-between">
                    <span className="font-mono text-sm text-brand-strong">0{index + 1}</span>
                    <span className="block">
                      <span className="block text-2xl font-semibold text-foreground">{value.title}</span>
                      <span className="mt-3 flex items-center gap-2 font-mono text-xs text-muted">
                        flip <span aria-hidden="true">↻</span>
                      </span>
                    </span>
                  </span>
                }
                back={
                  <span className="flex min-h-48 flex-col justify-between">
                    <span className="font-mono text-sm text-brand-strong">
                      0{index + 1} / {value.title}
                    </span>
                    <span className="block text-base leading-7 text-foreground">{value.description}</span>
                  </span>
                }
              />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="services-heading" className={`${sectionClass} py-12 lg:py-16`}>
        <SectionTitle id="services-heading" eyebrow="Services" title="What we can help with." />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2">
          {services.map((service, index) => (
            <li key={service.title}>
              <TiltCard max={6} className={`${cardSurface} p-6`}>
                <div className="lift">
                  <span className="font-mono text-xs text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-xl font-semibold text-foreground">{service.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted">{service.description}</p>
                </div>
              </TiltCard>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="team-heading" className={`${sectionClass} py-12 lg:py-16`}>
        <SectionTitle id="team-heading" eyebrow="The team" title="The people behind the work." />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((member) => (
            <li key={member.name}>
              <TiltCard className={`${cardSurface} flex items-center gap-5 p-6`}>
                <span className="lift flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-brand/40 bg-brand/10 font-mono text-lg font-semibold text-brand-strong shadow-[0_12px_30px_color-mix(in_srgb,var(--gem-2)_25%,transparent)]">
                  {member.initials}
                </span>
                <div>
                  <p className="text-lg font-semibold text-foreground">{member.name}</p>
                  <p className="mt-1 text-sm text-muted">{member.role}</p>
                </div>
              </TiltCard>
            </li>
          ))}
        </ul>
        <div className="mt-12 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/projects">
            See our projects <span aria-hidden="true">→</span>
          </ButtonLink>
          <ButtonLink href="/contact" variant="secondary">
            Work with us
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
