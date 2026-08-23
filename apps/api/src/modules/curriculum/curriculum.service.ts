import {
  chapters,
  concepts,
  curricula,
  and,
  asc,
  desc,
  eq,
  type DbClient,
} from "@mademy/db";

type Database = DbClient["db"];

export async function getPublishedChapterBySlug(
  db: Database,
  slug: string,
) {
  const [chapter] = await db
    .select({
      id: chapters.id,
      title: chapters.title,
      slug: chapters.slug,
      order: chapters.order,
      version: chapters.version,
      board: curricula.board,
      grade: curricula.grade,
      subject: curricula.subject,
      curriculumVersion: curricula.version,
    })
    .from(chapters)
    .innerJoin(curricula, eq(chapters.curriculumId, curricula.id))
    .where(
      and(
        eq(chapters.slug, slug),
        eq(chapters.status, "published"),
        eq(curricula.status, "published"),
      ),
    )
    .orderBy(desc(curricula.version), desc(chapters.version))
    .limit(1);

  if (!chapter) {
    return null;
  }

  const orderedConcepts = await db
    .select({
      id: concepts.id,
      title: concepts.title,
      slug: concepts.slug,
      description: concepts.description,
      order: concepts.order,
      difficulty: concepts.difficulty,
    })
    .from(concepts)
    .where(eq(concepts.chapterId, chapter.id))
    .orderBy(asc(concepts.order));

  return {
    id: chapter.id,
    title: chapter.title,
    slug: chapter.slug,
    order: chapter.order,
    version: chapter.version,
    curriculum: {
      board: chapter.board,
      grade: chapter.grade,
      subject: chapter.subject,
      version: chapter.curriculumVersion,
    },
    concepts: orderedConcepts,
  };
}
