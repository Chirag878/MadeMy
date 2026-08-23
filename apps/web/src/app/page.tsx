import { CurriculumChapter } from "@/components/curriculum-chapter";
import { DevelopmentStudentProfile } from "@/components/development-student-profile";
import { env } from "@/config/env";

export default function Home() {
  const demoStudentId =
    process.env.NODE_ENV === "development"
      ? env.NEXT_PUBLIC_DEMO_STUDENT_ID
      : undefined;

  return (
    <div className="min-h-full flex-1 bg-zinc-50 px-6 py-12 font-sans dark:bg-black">
      <main className="mx-auto w-full max-w-2xl rounded-2xl bg-white p-8 shadow-sm dark:bg-zinc-900">
        <CurriculumChapter
          board="CBSE"
          grade="8"
          subject="Science"
          chapterSlug="pressure-winds-storms-and-cyclones"
        />
        {demoStudentId && <DevelopmentStudentProfile userId={demoStudentId} />}
      </main>
    </div>
  );
}
