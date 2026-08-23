"use client";

import { useEffect, useState } from "react";

import { trpc } from "@/lib/trpc";

type StudentProfile = NonNullable<
  Awaited<ReturnType<typeof trpc.student.getProfile.query>>
>;

type StudentProfileState =
  | { status: "loading" }
  | { status: "ready"; student: StudentProfile }
  | { status: "not-found" }
  | { status: "error" };

type DevelopmentStudentProfileProps = {
  userId: string;
};

export function DevelopmentStudentProfile({
  userId,
}: DevelopmentStudentProfileProps) {
  const [state, setState] = useState<StudentProfileState>({
    status: "loading",
  });
  const [requestKey, setRequestKey] = useState(0);

  useEffect(() => {
    let active = true;

    setState({ status: "loading" });

    trpc.student.getProfile
      .query({ userId })
      .then((student) => {
        if (!active) {
          return;
        }

        setState(
          student ? { status: "ready", student } : { status: "not-found" },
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
  }, [requestKey, userId]);

  if (state.status === "loading") {
    return (
      <p className="mt-8 text-zinc-600 dark:text-zinc-400" aria-live="polite">
        Loading student profile...
      </p>
    );
  }

  if (state.status === "error") {
    return (
      <div className="mt-8 space-y-4" role="alert">
        <p className="text-red-700 dark:text-red-400">
          We could not load the development student profile.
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
        The development student profile was not found. Run the database seed
        after applying the migration.
      </p>
    );
  }

  const { student } = state;
  const profileFields = [
    ["Name", student.user.name],
    ["Board", student.profile.board],
    ["Grade", student.profile.grade],
    ["Language", student.profile.preferredLanguage],
    [
      "Onboarding",
      student.profile.onboardingCompleted ? "Completed" : "Not completed",
    ],
  ] as const;

  return (
    <section className="mt-8 border-t border-zinc-200 pt-8 dark:border-zinc-800">
      <h2 className="text-xl font-semibold text-zinc-950 dark:text-zinc-50">
        Development student
      </h2>
      <dl className="mt-4 grid gap-3 sm:grid-cols-2">
        {profileFields.map(([label, value]) => (
          <div
            key={label}
            className="rounded-xl border border-zinc-200 p-4 dark:border-zinc-800"
          >
            <dt className="text-xs font-medium uppercase tracking-wider text-zinc-500">
              {label}
            </dt>
            <dd className="mt-1 font-medium text-zinc-950 dark:text-zinc-50">
              {value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
