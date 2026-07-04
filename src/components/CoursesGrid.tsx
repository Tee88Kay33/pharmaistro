"use client";

import { useState } from "react";
import { courses, type Difficulty } from "@/data/courses";
import CourseCard from "./CourseCard";

const filters: Array<Difficulty | "All"> = [
  "All",
  "Beginner",
  "Intermediate",
  "Advanced",
];

export default function CoursesGrid() {
  const [active, setActive] = useState<(typeof filters)[number]>("All");

  const filtered =
    active === "All" ? courses : courses.filter((c) => c.difficulty === active);

  return (
    <div>
      <div
        className="flex flex-wrap justify-center gap-3 mb-12"
        role="tablist"
        aria-label="Filter courses by difficulty"
      >
        {filters.map((filter) => (
          <button
            key={filter}
            role="tab"
            aria-selected={active === filter}
            onClick={() => setActive(filter)}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
              active === filter
                ? "bg-navy text-white"
                : "bg-white text-navy-dark border border-slate-200 hover:border-teal/50"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      <p className="text-center text-sm text-slate-500 mb-8" aria-live="polite">
        Showing {filtered.length} course{filtered.length !== 1 ? "s" : ""}
      </p>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((course) => (
          <CourseCard key={course.slug} course={course} />
        ))}
      </div>
    </div>
  );
}
