import type { Types } from "mongoose";
import type { ImageDocument, Image } from "@/types";

export type WorkDocument = {
  _id: Types.ObjectId;

  title: string;
  slug: string;
  skills: string[];

  featured?: boolean;
  description?: string;

  projectLink?: string;
  githubLink?: string;

  coverImage: ImageDocument;
  otherImages?: ImageDocument[];

  meta?: {
    status?: "draft" | "published";
  };

  createdAt?: Date;
  updatedAt?: Date;
};

// Homepage work card
export type WorkSummary = {
  id: string;
  title: string;
  slug: string;
  featured: boolean;
  coverImage: Image;
};

// Full work information
export type WorkDetail = {
  id: string;
  title: string;
  slug: string;
  skills: string[];

  featured: boolean;
  description?: string;

  projectLink?: string;
  githubLink?: string;

  coverImage: Image;
  otherImages: Image[];
};
