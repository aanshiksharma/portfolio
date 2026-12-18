import {
  HeroSection,
  AboutSection,
  WorksSection,
  SkillsSection,
  ContactSection,
} from "@/features/home";
import {
  PublicProfile,
  SkillDetail,
  CategoryDetail,
  WorkSummary,
} from "@/types";

type Props = {
  data: {
    works: WorkSummary[];
    skills: SkillDetail[];
    categories: CategoryDetail[];
    profile: PublicProfile;
  };
};

export function HomePage({ data }: Props) {
  return (
    <>
      <HeroSection />
      <AboutSection profile={data.profile} />
      <WorksSection works={data.works} />
      <SkillsSection skills={data.skills} categories={data.categories} />
      <ContactSection profile={data.profile} />
    </>
  );
}
