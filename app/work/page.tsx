import { getWorks } from "@/lib/queries/works";
import { WorksPage } from "@/features/work";
import { WorkSummary } from "@/types";

export default async function Page() {
  const works: WorkSummary[] | null = await getWorks();

  if (!works) throw new Error("Public profile could not be loaded.");

  return <WorksPage works={works} />;
}
