import { CurriculumChapter } from "@/components/curriculum-chapter";

export default function Home() {
  return (
    <div className="min-h-full flex-1 bg-zinc-50 px-6 py-12 font-sans dark:bg-black">
      <main className="mx-auto w-full max-w-2xl rounded-2xl bg-white p-8 shadow-sm dark:bg-zinc-900">
        <CurriculumChapter slug="pressure-winds-storms-and-cyclones" />
      </main>
    </div>
  );
}
