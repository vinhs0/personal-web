import type { Metadata } from "next";

import { PageHeader, ProjectCard, sectionClass } from "@/app/_components/portfolio-ui";
import { projects } from "@/app/_lib/portfolio-content";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected web apps, websites, and backend systems.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Projects"
        title="Things I've designed, built, and shipped."
        copy="A mix of client work, internal tools, and open-source projects — each one solving a real problem for real people."
      />
      <section aria-label="Project list" className={`${sectionClass} pb-12`}>
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
