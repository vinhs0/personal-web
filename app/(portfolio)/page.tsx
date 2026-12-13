import {
  ButtonLink,
  ProjectCard,
  SectionTitle,
  sectionClass,
} from "@/app/_components/portfolio-ui";
import { ShowcaseCarousel } from "@/app/_components/showcase-carousel";
import { TiltCard } from "@/app/_components/tilt-card";
import { homeShowcase, homeStats, owner, projects } from "@/app/_lib/portfolio-content";

export default function HomePage() {
  const featured = projects.filter((project) => project.featured);

  return (
    <>
      <div className="rise pt-4 lg:pt-6">
        <ShowcaseCarousel slides={homeShowcase} />
      </div>

      <section
        aria-labelledby="hero-heading"
        className={`${sectionClass} grid gap-10 pb-16 pt-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:pb-20 lg:pt-16`}
      >
        <div>
          <p className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-medium text-foreground">
            <span className="pulse-dot h-2 w-2 rounded-full bg-[#4285f4]" aria-hidden="true" />
            {owner.availability}
          </p>
          <h1
            id="hero-heading"
            className="mt-7 text-balance text-5xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-6xl xl:text-7xl"
          >
            Hi, I&apos;m {owner.name.split(" ")[0]}.
            <span className="text-gradient block pb-2">I build for the web.</span>
          </h1>
        </div>

        <div className="lg:pb-3">
          <p className="max-w-xl text-base leading-8 text-muted md:text-lg">{owner.tagline}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/projects">
              See my work <span aria-hidden="true">→</span>
            </ButtonLink>
            <ButtonLink href="/profile" variant="secondary">
              View profile
            </ButtonLink>
          </div>
          <p className="mt-8 inline-flex items-center gap-2 text-sm text-muted">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 21s-7-6.1-7-11.5a7 7 0 0 1 14 0C19 14.9 12 21 12 21z" />
              <circle cx="12" cy="9.5" r="2.5" />
            </svg>
            {owner.location}
          </p>
        </div>
      </section>

      <section aria-label="Highlights" className={sectionClass}>
        <ul className="glass grid divide-y divide-line rounded-[28px] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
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
        <TiltCard max={4} className="gem-ring rounded-[2rem]">
          <div className="preserve-3d relative overflow-hidden rounded-[2rem] bg-[linear-gradient(135deg,var(--glow-1),var(--panel)_45%,var(--glow-3))] px-6 py-16 text-center sm:px-12 lg:py-20">
            <span
              aria-hidden="true"
              className="sparkle twinkle pointer-events-none absolute -right-6 -top-6 text-[9rem] opacity-30"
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
