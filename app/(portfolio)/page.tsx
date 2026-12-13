import {
  ButtonLink,
  ProjectCard,
  SectionTitle,
  sectionClass,
} from "@/app/_components/portfolio-ui";
import { ShowcaseCarousel } from "@/app/_components/showcase-carousel";
import { fill } from "@/app/_lib/i18n/config";
import { getContent } from "@/app/_lib/i18n/server";

export default async function HomePage() {
  const { t, dir, owner, homeStats, projects, showcase } = await getContent();
  const featured = projects.filter((project) => project.featured);
  // Only the control labels go to the browser; slide text is already filled in.
  const { label, previous, next, chooseSlide, show, pause, play, status, slideLabel } = t.showcase;
  const carouselLabels = { label, previous, next, chooseSlide, show, pause, play, status, slideLabel };

  return (
    <>
      <div className="rise pt-4 lg:pt-6">
        <ShowcaseCarousel slides={showcase} labels={carouselLabels} dir={dir} />
      </div>

      <section
        aria-labelledby="hero-heading"
        className={`${sectionClass} grid gap-10 pb-16 pt-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:pb-20 lg:pt-16`}
      >
        <div>
          <p className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-medium text-foreground">
            <span className="pulse-dot h-2 w-2 shrink-0 rounded-full bg-[#4285f4]" aria-hidden="true" />
            {owner.availability}
          </p>
          <h1
            id="hero-heading"
            className="mt-7 text-balance text-5xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-6xl xl:text-7xl"
          >
            {fill(t.home.greeting, { name: owner.firstName })}
            <span className="text-gradient block pb-2">{t.home.headline}</span>
          </h1>
        </div>

        <div className="lg:pb-3">
          <p className="max-w-xl text-base leading-8 text-muted md:text-lg">{owner.tagline}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/projects">
              {t.home.seeWork} <span aria-hidden="true" className="flip-rtl">→</span>
            </ButtonLink>
            <ButtonLink href="/profile" variant="secondary">
              {t.home.viewProfile}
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

      <section aria-label={t.home.highlightsLabel} className={sectionClass}>
        <ul className="glass grid divide-y divide-line rounded-[28px] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {homeStats.map((stat) => (
            <li key={stat.value} className="px-6 py-7 sm:px-8">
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
            eyebrow={t.home.featuredEyebrow}
            title={t.home.featuredTitle}
          />
          <ButtonLink href="/projects" variant="secondary">
            {t.home.allProjects} <span aria-hidden="true" className="flip-rtl">→</span>
          </ButtonLink>
        </div>
        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} viewLabel={t.projects.viewProject} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
