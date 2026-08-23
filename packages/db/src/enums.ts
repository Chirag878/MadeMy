import { pgEnum } from "drizzle-orm/pg-core";

export const publicationStatusValues = [
  "draft",
  "published",
  "archived",
] as const;

export const conceptDifficultyValues = [
  "beginner",
  "intermediate",
  "advanced",
] as const;

export const publicationStatusEnum = pgEnum(
  "publication_status",
  publicationStatusValues,
);

export const conceptDifficultyEnum = pgEnum(
  "concept_difficulty",
  conceptDifficultyValues,
);

export type PublicationStatus = (typeof publicationStatusValues)[number];
export type ConceptDifficulty = (typeof conceptDifficultyValues)[number];
