import { ArrowRight } from "lucide-react";

import { WorkSummary } from "@/types";

import { WorksGrid } from "@/features/work";
import { Button } from "@/components/ui/button";

type Props = { works: WorkSummary[] };

export function WorksSection({ works }: Props) {
  const featuredWork = works.filter((works) => works.featured);

  return (
    <section id="works" className="flex flex-col gap-18 py-18 px-4">
      <h2>Selected Work</h2>

      <WorksGrid works={featuredWork} />

      <Button href={"/work"} className="self-center">
        Explore All <ArrowRight size={20} />
      </Button>
    </section>
  );
}
