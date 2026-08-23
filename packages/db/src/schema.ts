import { sql } from "drizzle-orm";
import {
  check,
  index,
  integer,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";

import {
  conceptDifficultyEnum,
  publicationStatusEnum,
} from "./enums.js";

export {
  conceptDifficultyEnum,
  publicationStatusEnum,
} from "./enums.js";

export const curricula = pgTable(
  "curricula",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    board: text("board").notNull(),
    grade: text("grade").notNull(),
    subject: text("subject").notNull(),
    version: integer("version").default(1).notNull(),
    status: publicationStatusEnum("status").default("draft").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
  },
  (table) => [
    uniqueIndex("curricula_board_grade_subject_version_uidx").on(
      table.board,
      table.grade,
      table.subject,
      table.version,
    ),
    index("curricula_lookup_idx").on(
      table.board,
      table.grade,
      table.subject,
      table.status,
    ),
    check("curricula_version_positive_check", sql`${table.version} > 0`),
  ],
);

export const chapters = pgTable(
  "chapters",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    curriculumId: uuid("curriculum_id")
      .notNull()
      .references(() => curricula.id, { onDelete: "restrict" }),
    title: text("title").notNull(),
    slug: text("slug").notNull(),
    order: integer("display_order").notNull(),
    version: integer("version").default(1).notNull(),
    status: publicationStatusEnum("status").default("draft").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
  },
  (table) => [
    uniqueIndex("chapters_curriculum_slug_uidx").on(
      table.curriculumId,
      table.slug,
    ),
    uniqueIndex("chapters_curriculum_order_uidx").on(
      table.curriculumId,
      table.order,
    ),
    index("chapters_curriculum_status_idx").on(
      table.curriculumId,
      table.status,
    ),
    check("chapters_order_nonnegative_check", sql`${table.order} >= 0`),
    check("chapters_version_positive_check", sql`${table.version} > 0`),
  ],
);

export const concepts = pgTable(
  "concepts",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    chapterId: uuid("chapter_id")
      .notNull()
      .references(() => chapters.id, { onDelete: "restrict" }),
    title: text("title").notNull(),
    slug: text("slug").notNull(),
    description: text("description"),
    order: integer("display_order").notNull(),
    difficulty: conceptDifficultyEnum("difficulty").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
  },
  (table) => [
    uniqueIndex("concepts_chapter_slug_uidx").on(
      table.chapterId,
      table.slug,
    ),
    uniqueIndex("concepts_chapter_order_uidx").on(
      table.chapterId,
      table.order,
    ),
    index("concepts_chapter_difficulty_idx").on(
      table.chapterId,
      table.difficulty,
    ),
    check("concepts_order_nonnegative_check", sql`${table.order} >= 0`),
  ],
);
