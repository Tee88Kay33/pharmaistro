import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import CoursesGrid from "@/components/CoursesGrid";

export const metadata: Metadata = {
  title: "Training Courses",
  description:
    "Browse Pharmaistro's AI training catalog for pharmacists, technicians, and students — from beginner fundamentals to advanced medication safety workflows.",
  openGraph: {
    title: "Training Courses | Pharmaistro",
    description:
      "Browse Pharmaistro's AI training catalog for pharmacy professionals, from beginner fundamentals to advanced workflows.",
  },
};

export default function CoursesPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <SectionHeading
        eyebrow="Training Courses"
        title="Build AI skills at your own pace"
        description="Every course is designed for pharmacy professionals first — clear language, real workflows, no assumed technical background."
        className="mb-14"
      />
      <CoursesGrid />
    </div>
  );
}
