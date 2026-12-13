import { SiteFooter } from "@/app/_components/portfolio-ui";
import { SiteNav } from "@/app/_components/site-nav";
import { getContent } from "@/app/_lib/i18n/server";

export default async function PortfolioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { locale, t, owner, navItems } = await getContent();

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden">
      <SiteNav
        locale={locale}
        navItems={navItems}
        owner={{ name: owner.name, initials: owner.initials, role: owner.role }}
        labels={t.nav}
      />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}
