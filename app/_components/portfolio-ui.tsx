import Image from "next/image";
import Link from "next/link";

import { TiltCard } from "@/app/_components/tilt-card";
import { getContent } from "@/app/_lib/i18n/server";
import type { Project } from "@/app/_lib/portfolio-content";

export const sectionClass = "mx-auto max-w-7xl px-6 md:px-10 lg:px-12";

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="inline-flex items-center gap-2 text-sm font-medium text-brand-strong">
      <span aria-hidden="true" className="sparkle twinkle text-base" />
      {children}
    </p>
  );
}

export function PageHeader({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string;
  title: string;
  copy: string;
}) {
  return (
    <section className={`${sectionClass} pb-10 pt-16 lg:pb-14 lg:pt-24`}>
      <div className="rise">
        <Eyebrow>{eyebrow}</Eyebrow>
      </div>
      <h1 className="rise rise-1 mt-5 max-w-4xl text-balance text-4xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
        {title}
      </h1>
      <p className="rise rise-2 mt-6 max-w-2xl text-base leading-8 text-muted md:text-lg">
        {copy}
      </p>
    </section>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  id,
}: {
  eyebrow: string;
  title: string;
  id?: string;
}) {
  return (
    <div className="max-w-2xl space-y-4">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2
        id={id}
        className="text-balance text-3xl font-semibold tracking-tight text-foreground md:text-4xl"
      >
        {title}
      </h2>
    </div>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
}) {
  const styles =
    variant === "primary"
      ? "gem-fill shadow-[0_10px_30px_-8px_color-mix(in_srgb,var(--gem-2)_60%,transparent)] hover:brightness-110 hover:shadow-[0_14px_40px_-8px_color-mix(in_srgb,var(--gem-2)_75%,transparent)]"
      : "border border-line bg-surface text-foreground hover:border-brand/50 hover:bg-hover";

  return (
    <Link
      href={href}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition duration-200 ${styles}`}
    >
      {children}
    </Link>
  );
}

function ProjectImage({ project }: { project: Project }) {
  return (
    <div className="lift relative aspect-[5/4] overflow-hidden rounded-2xl border border-line bg-raised shadow-[0_20px_40px_var(--shadow)]">
      <Image
        src={project.image}
        alt=""
        fill
        sizes="(min-width: 1024px) 380px, (min-width: 768px) 45vw, 90vw"
        className="object-cover"
      />
    </div>
  );
}

export function ProjectCard({ project, viewLabel }: { project: Project; viewLabel: string }) {
  return (
    <TiltCard className="flex flex-col rounded-3xl border border-line bg-[linear-gradient(160deg,var(--card-from),var(--card-to))] p-5">
      <ProjectImage project={project} />

      <div className="mt-6 flex items-center justify-between gap-4 text-sm font-medium">
        <span style={{ color: `color-mix(in srgb, ${project.accent} var(--accent-text-mix), var(--foreground))` }}>{project.category}</span>
        <span className="text-muted">{project.year}</span>
      </div>

      <h3 className="mt-3 text-xl font-semibold text-foreground">{project.title}</h3>
      <p className="mt-3 flex-1 text-sm leading-7 text-muted">{project.summary}</p>

      <ul className="mt-5 flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <li
            key={tech}
            className="rounded-full border border-line bg-surface px-3 py-1 text-xs text-foreground/85"
          >
            {tech}
          </li>
        ))}
      </ul>

      {project.link ? (
        <a
          href={project.link}
          target="_blank"
          rel="noreferrer"
          className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-strong hover:text-foreground"
        >
          {viewLabel} <span aria-hidden="true" className="flip-rtl">↗</span>
        </a>
      ) : null}
    </TiltCard>
  );
}

export async function SiteFooter() {
  const { t, owner, navItems, socialLinks } = await getContent();

  return (
    <footer className="mt-20 border-t border-line">
      <div
        className={`${sectionClass} flex flex-col gap-8 py-10 lg:flex-row lg:items-end lg:justify-between`}
      >
        <div className="space-y-3">
          <p className="inline-flex items-center gap-2 text-lg font-semibold text-foreground">
            <span aria-hidden="true" className="sparkle" />
            {owner.name}
          </p>
          <p className="max-w-md text-sm leading-7 text-muted">{owner.tagline}</p>
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} {owner.name}
          </p>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:gap-12">
          <nav aria-label={t.nav.footerLabel}>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition hover:text-foreground">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
            {socialLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="transition hover:text-brand-strong">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
