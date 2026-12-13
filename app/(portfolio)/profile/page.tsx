import type { Metadata } from "next";
import Image from "next/image";

import {
  ButtonLink,
  Eyebrow,
  SectionTitle,
  sectionClass,
} from "@/app/_components/portfolio-ui";
import { SkillGlobe } from "@/app/_components/skill-globe";
import { TiltCard } from "@/app/_components/tilt-card";
import type { TimelineItem } from "@/app/_lib/portfolio-content";
import {
  education,
  experience,
  owner,
  profileBio,
  skills,
} from "@/app/_lib/portfolio-content";

export const metadata: Metadata = {
  title: "Profile",
  description: `${owner.name} — ${owner.role}. Skills, experience, and education.`,
};

function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <ol className="relative mt-8 space-y-8 border-l border-line pl-8">
      {items.map((item) => (
        <li key={`${item.period}-${item.title}`} className="relative">
          <span
            aria-hidden="true"
            className="absolute -left-[37px] top-1.5 h-3 w-3 rounded-full border-2 border-brand bg-background shadow-[0_0_12px_color-mix(in_srgb,var(--gem-2)_70%,transparent)]"
          />
          <p className="font-mono text-xs text-accent">{item.period}</p>
          <h3 className="mt-2 text-lg font-semibold text-foreground">{item.title}</h3>
          <p className="mt-0.5 text-sm text-brand-strong">{item.place}</p>
          <p className="mt-2 text-sm leading-7 text-muted">{item.description}</p>
        </li>
      ))}
    </ol>
  );
}

export default function ProfilePage() {
  const allSkills = skills.flatMap((group) => group.items);

  return (
    <>
      <section
        className={`${sectionClass} grid gap-12 pb-12 pt-14 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16 lg:pt-20`}
      >
        <div className="rise mx-auto w-full max-w-sm">
          <TiltCard max={12} className="rounded-[2rem] border border-brand/30 bg-raised p-3">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem]">
              <Image
                src={owner.portrait}
                alt={`Portrait of ${owner.name}`}
                fill
                priority
                sizes="(min-width: 1024px) 24rem, 100vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            </div>
            <div className="lift absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-brand/40 bg-background px-4 py-2 font-mono text-xs text-brand-strong shadow-[0_12px_30px_var(--shadow)]">
              {owner.role}
            </div>
          </TiltCard>
        </div>

        <div className="rise rise-1">
          <Eyebrow>Profile</Eyebrow>
          <h1 className="mt-5 text-5xl font-semibold tracking-tight text-foreground sm:text-6xl">
            {owner.name}
          </h1>
          <div className="mt-6 max-w-2xl space-y-4 text-base leading-8 text-muted">
            {profileBio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <dl className="mt-8 grid max-w-xl gap-4 sm:grid-cols-2">
            <div className="glass rounded-2xl p-4">
              <dt className="font-mono text-xs text-muted">location</dt>
              <dd className="mt-1.5 text-sm font-semibold text-foreground">{owner.location}</dd>
            </div>
            <div className="glass rounded-2xl p-4">
              <dt className="font-mono text-xs text-muted">email</dt>
              <dd className="mt-1.5 text-sm font-semibold text-foreground">
                <a href={`mailto:${owner.email}`} className="hover:text-brand-strong">
                  {owner.email}
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section
        aria-labelledby="skills-heading"
        className={`${sectionClass} grid items-center gap-10 py-16 lg:grid-cols-2 lg:py-20`}
      >
        <div>
          <SectionTitle id="skills-heading" eyebrow="Skills" title="Tools I reach for." />
          <div className="mt-8 space-y-6">
            {skills.map((group) => (
              <div key={group.group}>
                <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
                  {group.group}
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-md border border-brand/25 bg-brand/10 px-3 py-1.5 text-sm text-brand-strong"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div>
          <SkillGlobe items={allSkills} />
          <p className="mt-2 text-center font-mono text-[11px] text-muted">drag the globe ↻</p>
        </div>
      </section>

      <section className={`${sectionClass} grid gap-14 py-12 lg:grid-cols-2 lg:py-16`}>
        <div>
          <SectionTitle eyebrow="Experience" title="Where I've worked." />
          <Timeline items={experience} />
        </div>
        <div>
          <SectionTitle eyebrow="Education" title="Where I learned." />
          <Timeline items={education} />
          <div className="mt-12">
            <ButtonLink href="/contact">
              Let&apos;s work together <span aria-hidden="true">→</span>
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
