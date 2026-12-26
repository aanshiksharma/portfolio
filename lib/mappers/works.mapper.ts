import type { WorkDocument, WorkSummary, WorkDetail } from "@/types";

export function toWorkSummary(work: WorkDocument): WorkSummary {
  return {
    id: work._id.toString(),
    slug: work.slug,
    title: work.title,
    featured: work.featured ?? false,
    coverImage: {
      fileName: work.coverImage.fileName,
      publicId: work.coverImage.publicId,
      url: work.coverImage.url,
    },
  };
}

export function toWorkDetail(work: WorkDocument): WorkDetail {
  return {
    id: work._id.toString(),
    title: work.title,
    slug: work.slug,
    skills: work.skills,
    featured: work.featured ?? false,
    description: work.description,
    projectLink: work.projectLink,
    githubLink: work.githubLink,

    coverImage: {
      fileName: work.coverImage.fileName,
      publicId: work.coverImage.publicId,
      url: work.coverImage.url,
    },

    otherImages: (work.otherImages ?? []).map((image) => ({
      fileName: image.fileName,
      publicId: image.publicId,
      url: image.url,
    })),
  };
}
