import { WorkSummary } from "@/types";
import { WorksGrid } from "./works-grid";

type Props = { works: WorkSummary[] };

export function WorksPage({ works }: Props) {
  return (
    <>
      <section className="min-h-[80svh] flex justify-between items-end px-4 md:px-8 py-18">
        <h1>Work</h1>

        <p className="text-muted">A gallery of projects I have worked on</p>
      </section>

      <section className="px-4">
        <WorksGrid works={works} />
      </section>
    </>
  );
}
