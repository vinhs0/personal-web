import Link from "next/link";

import { TiltCard } from "@/app/_components/tilt-card";
import type { Project } from "@/app/_lib/portfolio-content";
import { navItems, owner, socialLinks } from "@/app/_lib/portfolio-content";

export const sectionClass = "mx-auto max-w-7xl px-6 md:px-10 lg:px-12";

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-brand-strong">
      <span aria-hidden="true" className="text-muted">
        {"// "}
      </span>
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
      ? "bg-brand text-on-brand shadow-[0_0_32px_rgba(34,197,94,0.35)] hover:bg-brand-strong hover:shadow-[0_0_44px_rgba(34,197,94,0.5)]"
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

/** A tiny browser-window mock-up in the project's accent colour. */
function ProjectPreview({ accent }: { accent: string }) {
  return (
    <div
      aria-hidden="true"
      className="lift relative overflow-hidden rounded-2xl border border-line bg-background/80 p-3 shadow-[0_20px_40px_var(--shadow)]"
    >
      <div className="flex gap-1.5">
        <span className="h-2 w-2 rounded-full bg-fill" />
        <span className="h-2 w-2 rounded-full bg-fill" />
        <span className="h-2 w-2 rounded-full bg-fill" />
      </div>
      <div className="mt-3 grid grid-cols-[1fr_2fr] gap-2">
        <div className="space-y-1.5">
          <div className="h-2 rounded-full bg-fill" />
          <div className="h-2 w-3/4 rounded-full bg-fill" />
          <div className="h-2 w-1/2 rounded-full bg-fill" />
        </div>
        <div
          className="h-14 rounded-lg"
          style={{
            background: `linear-gradient(135deg, ${accent}, ${accent}22)`,
          }}
        />
      </div>
      <div
        className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full blur-2xl"
        style={{ background: `${accent}55` }}
      />
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <TiltCard className="flex flex-col rounded-3xl border border-line bg-[linear-gradient(160deg,var(--card-from),var(--card-to))] p-5">
      <ProjectPreview accent={project.accent} />

      <div className="mt-6 flex items-center justify-between gap-4 font-mono text-xs uppercase tracking-[0.14em]">
        <span style={{ color: `color-mix(in srgb, ${project.accent} var(--accent-text-mix), var(--foreground))` }}>{project.category}</span>
        <span className="text-muted">{project.year}</span>
      </div>

      <h3 className="mt-3 text-xl font-semibold text-foreground">{project.title}</h3>
      <p className="mt-3 flex-1 text-sm leading-7 text-muted">{project.summary}</p>

      <ul className="mt-5 flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <li
            key={tech}
            className="rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-[11px] text-foreground/85"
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
          View project <span aria-hidden="true">↗</span>
        </a>
      ) : null}
    </TiltCard>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-line">
      <div
        className={`${sectionClass} flex flex-col gap-8 py-10 lg:flex-row lg:items-end lg:justify-between`}
      >
        <div className="space-y-3">
          <p className="text-lg font-semibold text-foreground">{owner.name}</p>
          <p className="max-w-md text-sm leading-7 text-muted">{owner.tagline}</p>
          <p className="font-mono text-xs text-muted">
            © {new Date().getFullYear()} {owner.name}
          </p>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:gap-12">
          <nav aria-label="Footer">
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
