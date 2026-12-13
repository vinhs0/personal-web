import type { Metadata } from "next";

import { PageHeader, sectionClass } from "@/app/_components/portfolio-ui";
import { TiltCard } from "@/app/_components/tilt-card";
import { fill } from "@/app/_lib/i18n/config";
import { getContent } from "@/app/_lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getContent();
  return { title: t.nav.contact, description: t.meta.contactDescription };
}

export default async function ContactPage() {
  const { t, owner, socialLinks } = await getContent();

  return (
    <>
      <PageHeader eyebrow={t.contact.eyebrow} title={t.contact.title} copy={t.contact.copy} />
      <section className={`${sectionClass} grid gap-6 lg:grid-cols-[1.25fr_0.75fr]`}>
        <TiltCard
          max={5}
          className="rounded-[2rem] border border-brand/30 bg-[linear-gradient(135deg,var(--glow-1),var(--panel)_50%,var(--glow-3))] p-8 sm:p-10"
        >
          <div className="lift">
            <p className="font-mono text-xs text-muted">
              <span dir="ltr" className="inline-block">
                <span className="text-brand-strong">$</span> mail --to
              </span>
            </p>
            <a
              href={`mailto:${owner.email}`}
              dir="ltr"
              className="rtl:text-right text-gradient mt-4 block break-all text-3xl font-semibold leading-tight sm:text-4xl"
            >
              {owner.email}
            </a>
            <p className="mt-6 max-w-md text-sm leading-7 text-muted">
              {fill(t.contact.availabilityNote, {
                availability: owner.availability,
                location: owner.location,
              })}
            </p>
          </div>
        </TiltCard>

        <TiltCard
          max={5}
          className="rounded-[2rem] border border-line bg-[linear-gradient(160deg,var(--card-from),var(--card-to))] p-8"
        >
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted">{t.contact.elsewhere}</p>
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
                      className="flip-rtl transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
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
