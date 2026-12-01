import type { Metadata } from "next";

import { PageHeader, sectionClass } from "@/app/_components/portfolio-ui";
import { TiltCard } from "@/app/_components/tilt-card";
import { owner, socialLinks } from "@/app/_lib/portfolio-content";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${owner.name}.`,
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's build something together."
        copy="Tell me a little about your project, timeline, and budget. I usually reply within two working days."
      />
      <section className={`${sectionClass} grid gap-6 lg:grid-cols-[1.25fr_0.75fr]`}>
        <TiltCard
          max={5}
          className="rounded-[2rem] border border-brand/30 bg-[linear-gradient(135deg,rgba(34,197,94,0.16),var(--panel)_50%,rgba(56,189,248,0.12))] p-8 sm:p-10"
        >
          <div className="lift">
            <p className="font-mono text-xs text-muted">
              <span className="text-brand-strong">$</span> mail --to
            </p>
            <a
              href={`mailto:${owner.email}`}
              className="text-gradient mt-4 block break-all text-3xl font-semibold leading-tight sm:text-4xl"
            >
              {owner.email}
            </a>
            <p className="mt-6 max-w-md text-sm leading-7 text-muted">
              {owner.availability}. Based in {owner.location} and happy to work
              remotely across time zones.
            </p>
          </div>
        </TiltCard>

        <TiltCard
          max={5}
          className="rounded-[2rem] border border-line bg-[linear-gradient(160deg,var(--card-from),var(--card-to))] p-8"
        >
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">Elsewhere</p>
          <ul className="mt-4 divide-y divide-line">
            {socialLinks.map((link) => {
              const external = link.href.startsWith("http");
              return (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noreferrer" : undefined}
                    className="group flex min-h-14 items-center justify-between py-3 text-lg font-semibold text-foreground transition hover:text-brand-strong"
                  >
                    {link.label}
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    >
                      ↗
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </TiltCard>
      </section>
    </>
  );
}
