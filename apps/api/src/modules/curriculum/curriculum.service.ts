import {
  chapters,
  concepts,
  curricula,
  and,
  asc,
  eq,
  type DbClient,
} from "@mademy/db";

type Database = DbClient["db"];

type GetPublishedChapterInput = {
  board: string;
  grade: string;
  subject: string;
  chapterSlug: string;
};

export async function getPublishedChapter(
  db: Database,
  input: GetPublishedChapterInput,
) {
  const [curriculum] = await db
    .select({
      id: curricula.id,
      board: curricula.board,
      grade: curricula.grade,
      subject: curricula.subject,
      version: curricula.version,
    })
    .from(curricula)
    .where(
      and(
        eq(curricula.board, input.board),
        eq(curricula.grade, input.grade),
        eq(curricula.subject, input.subject),
        eq(curricula.status, "published"),
      ),
    )
    .limit(1);

  if (!curriculum) {
    return null;
  }

  const [chapter] = await db
    .select({
      id: chapters.id,
      title: chapters.title,
      slug: chapters.slug,
      order: chapters.order,
      version: chapters.version,
    })
    .from(chapters)
    .where(
      and(
        eq(chapters.curriculumId, curriculum.id),
        eq(chapters.slug, input.chapterSlug),
        eq(chapters.status, "published"),
      ),
    )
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
      board: curriculum.board,
      grade: curriculum.grade,
      subject: curriculum.subject,
      version: curriculum.version,
    },
    concepts: orderedConcepts,
  };
}
