import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { ProjectSummary } from "@/types";

import { ProjectsGrid } from "@/features/projects";
import { Button } from "@/components/ui/button";

type Props = { projects: ProjectSummary[] };

export function ProjectsSection({ projects }: Props) {
  const featuredProjects = projects.filter((project) => project.featured);

  return (
    <section id="projects" className="flex flex-col gap-18 py-18 px-4">
      <h2>Selected Work</h2>

      <ProjectsGrid projects={featuredProjects} />

      <Button href={"/work"} className="self-center">
        Explore All <ArrowRight size={20} />
      </Button>
    </section>
  );
}
