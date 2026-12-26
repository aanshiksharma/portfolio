import { WorkSummary } from "@/types";
import { WorkCard } from "./work-card";

type Props = { works: WorkSummary[] };

export function WorksGrid({ works }: Props) {
  return (
    <div
      id="worksList"
      className="relative z-1 grid md:grid-cols-5 gap-6 md:gap-4 overflow-hidden"
    >
      {works.map((work, index) => (
        <WorkCard
          key={work.id}
          work={work}
          className={`
            ${index % 4 === 0 || index % 3 === 0 ? "md:col-span-3" : "md:col-span-2"}
            ${index === works.length - 1 && (index + 1) % 2 !== 0 ? "md:col-span-5" : ""}
          `}
        />
      ))}
    </div>
  );
}
