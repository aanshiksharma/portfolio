import Work from "@/models/Works";
import { connectDB } from "../mongodb";
import { toWorkSummary } from "../mappers/works.mapper";
import type { WorkDocument, WorkSummary } from "@/types";

export const getWorks = async (): Promise<WorkSummary[]> => {
  await connectDB();

  const works = await Work.find().lean<WorkDocument[]>();

  return works.map(toWorkSummary);
};
