"use client";

import { useEffect, useState } from "react";

import { trpc } from "@/lib/trpc";

type Chapter = NonNullable<
  Awaited<ReturnType<typeof trpc.curriculum.getChapter.query>>
>;

type ChapterState =
  | { status: "loading" }
  | { status: "ready"; chapter: Chapter }
  | { status: "not-found" }
  | { status: "error" };

type CurriculumChapterProps = {
  board: string;
  grade: string;
  subject: string;
  chapterSlug: string;
};

export function CurriculumChapter({
  board,
  grade,
  subject,
  chapterSlug,
}: CurriculumChapterProps) {
  const [state, setState] = useState<ChapterState>({ status: "loading" });
  const [requestKey, setRequestKey] = useState(0);

  useEffect(() => {
    let active = true;

    setState({ status: "loading" });

    trpc.curriculum.getChapter
      .query({
        board,
        grade,
        subject,
        chapterSlug,
      })
      .then((chapter) => {
        if (!active) {
          return;
        }

        setState(
          chapter
            ? { status: "ready", chapter }
            : { status: "not-found" },
        );
      })
      .catch(() => {
        if (active) {
          setState({ status: "error" });
        }
      });

    return () => {
      active = false;
    };
  }, [board, chapterSlug, grade, requestKey, subject]);

  if (state.status === "loading") {
    return (
      <p className="mt-8 text-zinc-600 dark:text-zinc-400" aria-live="polite">
        Loading chapter...
      </p>
    );
  }

  if (state.status === "error") {
    return (
      <div className="mt-8 space-y-4" role="alert">
        <p className="text-red-700 dark:text-red-400">
          We could not load this chapter. Check that the API is running and try
          again.
        </p>
        <button
          type="button"
          className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white dark:bg-zinc-100 dark:text-zinc-900"
          onClick={() => setRequestKey((key) => key + 1)}
        >
          Try again
        </button>
      </div>
    );
  }

  if (state.status === "not-found") {
    return (
      <p className="mt-8 text-zinc-600 dark:text-zinc-400" role="status">
        This published chapter was not found. Run the curriculum seed after
        applying the migration.
      </p>
    );
  }

  const { chapter } = state;

  return (
    <article className="mt-8">
      <p className="text-sm font-medium uppercase tracking-wider text-sky-700 dark:text-sky-400">
        {chapter.curriculum.board} · Class {chapter.curriculum.grade} ·{" "}
        {chapter.curriculum.subject}
      </p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
        {chapter.title}
      </h1>

      <ol className="mt-8 space-y-4">
        {chapter.concepts.map((concept) => (
          <li
            key={concept.id}
            className="rounded-xl border border-zinc-200 p-5 dark:border-zinc-800"
          >
            <div className="flex items-start gap-4">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-sky-100 text-sm font-semibold text-sky-800 dark:bg-sky-950 dark:text-sky-300">
                {concept.order}
              </span>
              <div>
                <h2 className="font-semibold text-zinc-950 dark:text-zinc-50">
                  {concept.title}
                </h2>
                {concept.description && (
                  <p className="mt-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                    {concept.description}
                  </p>
                )}
                <p className="mt-2 text-xs font-medium capitalize text-zinc-500">
                  {concept.difficulty}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </article>
  );
}
