import { fileURLToPath } from "node:url";

import dotenv from "dotenv";

import { createDb } from "./client.js";
import {
  chapters,
  concepts,
  curricula,
  studentProfiles,
  users,
} from "./schema.js";

dotenv.config({
  path: fileURLToPath(new URL("../.env", import.meta.url)),
});

const databaseUrl = process.env.DATABASE_URL;
const DEVELOPMENT_STUDENT_ID = "00000000-0000-4000-8000-000000000001";

if (!databaseUrl) {
  throw new Error("DATABASE_URL is required. Add it to packages/db/.env.");
}

const chapterSeed = {
  title: "Pressure, Winds, Storms & Cyclones",
  slug: "pressure-winds-storms-and-cyclones",
  order: 1,
} as const;

const conceptSeeds = [
  {
    title: "Understanding Pressure",
    slug: "understanding-pressure",
    description:
      "Explore pressure as force acting over an area in solids, liquids, and gases.",
    order: 1,
    difficulty: "beginner",
  },
  {
    title: "Atmospheric Pressure",
    slug: "atmospheric-pressure",
    description:
      "Learn how the weight of air creates atmospheric pressure around us.",
    order: 2,
    difficulty: "beginner",
  },
  {
    title: "How Winds Form",
    slug: "how-winds-form",
    description:
      "Connect uneven heating and pressure differences to the movement of air.",
    order: 3,
    difficulty: "intermediate",
  },
  {
    title: "Storms and Thunderstorms",
    slug: "storms-and-thunderstorms",
    description:
      "Understand how rapidly rising air can develop into thunderstorms and severe weather.",
    order: 4,
    difficulty: "intermediate",
  },
  {
    title: "Cyclones and Safety",
    slug: "cyclones-and-safety",
    description:
      "Study cyclone formation, warning systems, and practical safety measures.",
    order: 5,
    difficulty: "advanced",
  },
] as const;

const connection = createDb(databaseUrl);

try {
  await connection.db.transaction(async (tx) => {
    const [studentUser] = await tx
      .insert(users)
      .values({
        id: DEVELOPMENT_STUDENT_ID,
        email: "student.demo@mademy.local",
        name: "Demo Student",
        status: "active",
      })
      .onConflictDoUpdate({
        target: users.email,
        set: {
          name: "Demo Student",
          status: "active",
          updatedAt: new Date(),
        },
      })
      .returning({ id: users.id });

    if (!studentUser) {
      throw new Error("Failed to seed the development student.");
    }

    await tx
      .insert(studentProfiles)
      .values({
        userId: studentUser.id,
        board: "CBSE",
        grade: "8",
        preferredLanguage: "English",
        timezone: "UTC",
        onboardingCompleted: false,
      })
      .onConflictDoUpdate({
        target: studentProfiles.userId,
        set: {
          board: "CBSE",
          grade: "8",
          preferredLanguage: "English",
          timezone: "UTC",
          onboardingCompleted: false,
          updatedAt: new Date(),
        },
      });

    const [curriculum] = await tx
      .insert(curricula)
      .values({
        board: "CBSE",
        grade: "8",
        subject: "Science",
        status: "published",
      })
      .onConflictDoUpdate({
        target: [curricula.board, curricula.grade, curricula.subject],
        set: {
          status: "published",
          updatedAt: new Date(),
        },
      })
      .returning({ id: curricula.id });

    if (!curriculum) {
      throw new Error("Failed to seed the curriculum.");
    }

    const [chapter] = await tx
      .insert(chapters)
      .values({
        curriculumId: curriculum.id,
        ...chapterSeed,
        status: "published",
      })
      .onConflictDoUpdate({
        target: [chapters.curriculumId, chapters.slug],
        set: {
          title: chapterSeed.title,
          order: chapterSeed.order,
          status: "published",
          updatedAt: new Date(),
        },
      })
      .returning({ id: chapters.id });

    if (!chapter) {
      throw new Error("Failed to seed the chapter.");
    }

    for (const concept of conceptSeeds) {
      await tx
        .insert(concepts)
        .values({
          chapterId: chapter.id,
          ...concept,
        })
        .onConflictDoUpdate({
          target: [concepts.chapterId, concepts.slug],
          set: {
            title: concept.title,
            description: concept.description,
            order: concept.order,
            difficulty: concept.difficulty,
            updatedAt: new Date(),
          },
        });
    }
  });

  console.log(
    "Seeded CBSE Class 8 Science: Pressure, Winds, Storms & Cyclones.",
  );
  console.log("Seeded development student: student.demo@mademy.local.");
} finally {
  await connection.close();
}
