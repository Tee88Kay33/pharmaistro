import type { Course } from "@/data/courses";
import DifficultyBadge from "./DifficultyBadge";

export default function CourseCard({ course }: { course: Course }) {
  return (
    <article className="group flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/50 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-teal/10 hover:border-teal/30">
      <div className="flex items-center justify-between gap-3">
        <DifficultyBadge level={course.difficulty} />
        <span className="text-xs font-medium text-slate-500">
          {course.duration}
        </span>
      </div>

      <h3 className="text-lg font-bold text-navy-dark leading-snug">
        {course.title}
      </h3>

      <p className="text-sm text-slate-600 leading-relaxed flex-1">
        {course.description}
      </p>

      <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-sm">
        <span className="text-slate-500">{course.modules} modules</span>
        <span className="font-semibold text-teal group-hover:text-teal-dark">
          View course →
        </span>
      </div>
    </article>
  );
}
