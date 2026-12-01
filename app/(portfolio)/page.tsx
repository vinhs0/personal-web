import { HeroScene } from "@/app/_components/hero-scene";
import {
  ButtonLink,
  ProjectCard,
  SectionTitle,
  sectionClass,
} from "@/app/_components/portfolio-ui";
import { TiltCard } from "@/app/_components/tilt-card";
import { homeStats, owner, projects } from "@/app/_lib/portfolio-content";

export default function HomePage() {
  const featured = projects.filter((project) => project.featured);

  return (
    <>
      <section
        aria-labelledby="hero-heading"
        className={`${sectionClass} grid items-center gap-6 pb-12 pt-10 lg:min-h-[min(calc(100vh-5rem),760px)] lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pb-16`}
      >
        <div>
          <p className="rise inline-flex items-center gap-2.5 rounded-full border border-brand/30 bg-brand/10 px-3.5 py-1.5 font-mono text-xs text-brand-strong">
            <span className="pulse-dot h-2 w-2 rounded-full bg-brand" aria-hidden="true" />
            {owner.availability}
          </p>
          <h1
            id="hero-heading"
            className="rise rise-1 mt-7 text-balance text-5xl font-semibold leading-[1.04] tracking-tight text-foreground sm:text-6xl xl:text-7xl"
          >
            Hi, I&apos;m {owner.name.split(" ")[0]}.
            <span className="text-gradient block pb-1">I build for the web.</span>
          </h1>
          <p className="rise rise-2 mt-6 max-w-xl text-base leading-8 text-muted md:text-lg">
            {owner.tagline}
          </p>
          <div className="rise rise-3 mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/projects">
              See my work <span aria-hidden="true">→</span>
            </ButtonLink>
            <ButtonLink href="/profile" variant="secondary">
              View profile
            </ButtonLink>
          </div>
          <p className="mt-10 font-mono text-xs text-muted">
            <span className="text-brand-strong">$</span> location --current{" "}
            <span className="text-foreground">&quot;{owner.location}&quot;</span>
          </p>
        </div>

        <div className="rise rise-2 relative mx-auto w-full max-w-[560px]">
          <HeroScene />
          <p className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-[11px] text-muted">
            drag to spin ↻
          </p>
        </div>
      </section>

      <section aria-label="Highlights" className={sectionClass}>
        <ul className="glass grid divide-y divide-line rounded-3xl sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {homeStats.map((stat) => (
            <li key={stat.label} className="px-6 py-7 sm:px-8">
              <p className="text-gradient text-4xl font-semibold tracking-tight">
                {stat.value}
              </p>
              <p className="mt-2 text-sm text-muted">{stat.label}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="featured-heading" className={`${sectionClass} py-20 lg:py-28`}>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionTitle
            id="featured-heading"
            eyebrow="Selected work"
            title="A few projects I'm proud of."
          />
          <ButtonLink href="/projects" variant="secondary">
            All projects <span aria-hidden="true">→</span>
          </ButtonLink>
        </div>
        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </section>

      <section className={sectionClass}>
        <TiltCard max={4} className="rounded-[2rem] border border-brand/30">
          <div className="preserve-3d relative rounded-[2rem] bg-[linear-gradient(135deg,rgba(34,197,94,0.18),var(--panel)_45%,rgba(56,189,248,0.16))] px-6 py-16 text-center sm:px-12 lg:py-20">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(var(--grid)_1px,transparent_1px),linear-gradient(90deg,var(--grid)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_at_center,#000,transparent_75%)]"
            />
            <div className="lift relative mx-auto max-w-2xl">
              <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-5xl">
                Have a project in mind?
              </h2>
              <p className="mt-5 text-base leading-8 text-muted">
                I&apos;m happy to talk through ideas, timelines, and how I can help.
              </p>
              <div className="mt-8 flex justify-center">
                <ButtonLink href="/contact">
                  Get in touch <span aria-hidden="true">→</span>
                </ButtonLink>
              </div>
            </div>
          </div>
        </TiltCard>
      </section>
    </>
  );
}
