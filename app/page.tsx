import { getWorks } from "@/lib/queries/works";
import { getSkills } from "@/lib/queries/skills";
import { getCategories } from "@/lib/queries/categories";
import { getProfile } from "@/lib/queries/profile";

import { HomePage } from "@/features/home";
import {
  WorkSummary,
  SkillDetail,
  CategoryDetail,
  PublicProfile,
} from "@/types";

export const revalidate = 120;

export default async function Home() {
  const [works, skills, categories, profile]: [
    WorkSummary[],
    SkillDetail[],
    CategoryDetail[],
    PublicProfile | null,
  ] = await Promise.all([
    getWorks(),
    getSkills(),
    getCategories(),
    getProfile(),
  ]);

  if (!profile) throw new Error("Public profile could not be loaded.");

  return <HomePage data={{ works, skills, categories, profile }} />;
}
