import type { Difficulty } from "@/data/courses";

const styles: Record<Difficulty, string> = {
  Beginner: "bg-teal-light text-teal-dark",
  Intermediate: "bg-navy/10 text-navy",
  Advanced: "bg-navy text-white",
};

export default function DifficultyBadge({ level }: { level: Difficulty }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${styles[level]}`}
    >
      {level}
    </span>
  );
}
