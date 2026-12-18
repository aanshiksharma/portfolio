import Link from "next/link";
import Image from "next/image";

import { ProjectSummary } from "@/types";

type Props = {
  project: ProjectSummary;
  className?: string;
};

export function ProjectCard({ project, className }: Props) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className={`group relative grid gap-4 min-h-110 md:max-h-110 overflow-hidden rounded-2xl ${className}`}
    >
      <div className="absolute inset-0 z-10 flex items-center justify-center px-4 py-4 bg-background/30 md:backdrop-blur transition ease-out duration-300 md:opacity-0 hover:opacity-100">
        <h3 className="text-5xl">{project.title}</h3>
      </div>

      <div className="rounded-2xl overflow-hidden transition-shadow ease-out duration-300">
        <Image
          src={project.coverImage.url}
          alt={`${project.title} image`}
          width={500}
          height={40}
          className="group-hover:scale-110 object-cover object-center w-full h-full aspect-video transition ease-out duration-600"
        />
      </div>
    </Link>
  );
}
