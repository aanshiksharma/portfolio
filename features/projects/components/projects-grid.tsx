import { ProjectSummary } from "@/types";
import { ProjectCard } from "./project-card";

type Props = { projects: ProjectSummary[] };

/*
f(n) = 4n , 4n - 1
*/

export function ProjectsGrid({ projects }: Props) {
  return (
    <div
      id="projectsList"
      className="relative z-1 grid md:grid-cols-5 gap-6 md:gap-4 overflow-hidden"
    >
      {projects.map((project, index) => (
        <ProjectCard
          key={project.id}
          project={project}
          className={`
            ${index % 4 === 0 || index % 3 === 0 ? "md:col-span-3" : "md:col-span-2"}
            ${index === projects.length - 1 && (index + 1) % 2 !== 0 ? "md:col-span-5" : ""}
          `}
        />
      ))}
    </div>
  );
}
