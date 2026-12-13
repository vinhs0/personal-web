import type { Metadata } from "next";

import { PageHeader, ProjectCard, sectionClass } from "@/app/_components/portfolio-ui";
import { getContent } from "@/app/_lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getContent();
  return { title: t.nav.projects, description: t.meta.projectsDescription };
}

export default async function ProjectsPage() {
  const { t, projects } = await getContent();

  return (
    <>
      <PageHeader eyebrow={t.projects.eyebrow} title={t.projects.title} copy={t.projects.copy} />
      <section aria-label={t.projects.listLabel} className={`${sectionClass} pb-12`}>
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} viewLabel={t.projects.viewProject} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
