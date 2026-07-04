export type Difficulty = "Beginner" | "Intermediate" | "Advanced";

export type Course = {
  slug: string;
  title: string;
  difficulty: Difficulty;
  duration: string;
  description: string;
  modules: number;
};

export const courses: Course[] = [
  {
    slug: "ai-fundamentals-for-pharmacists",
    title: "AI Fundamentals for Pharmacists",
    difficulty: "Beginner",
    duration: "2 hours",
    description:
      "Start here. A plain-language introduction to how AI models work, where they help in pharmacy practice, and where their limits are — no coding required.",
    modules: 5,
  },
  {
    slug: "prompt-engineering-for-clinical-workflows",
    title: "Prompt Engineering for Clinical Workflows",
    difficulty: "Intermediate",
    duration: "3 hours",
    description:
      "Learn to write clear, structured prompts that get reliable output from AI tools for chart summaries, patient handouts, and clinical documentation.",
    modules: 6,
  },
  {
    slug: "ai-for-medication-safety-reviews",
    title: "AI for Medication Safety Reviews",
    difficulty: "Advanced",
    duration: "4 hours",
    description:
      "Use AI as a second set of eyes for interaction checks and dosing reviews — with a strong focus on verification, audit trails, and knowing when to override.",
    modules: 7,
  },
  {
    slug: "automating-pharmacy-admin-tasks",
    title: "Automating Pharmacy Admin Tasks",
    difficulty: "Intermediate",
    duration: "2.5 hours",
    description:
      "Cut down on repetitive paperwork — scheduling, inventory notes, and insurance correspondence — using AI-assisted templates and workflows.",
    modules: 5,
  },
  {
    slug: "ai-literacy-for-pharmacy-students",
    title: "AI Literacy for Pharmacy Students",
    difficulty: "Beginner",
    duration: "1.5 hours",
    description:
      "A foundational course built for students entering a profession that will look very different by graduation. Covers ethics, bias, and responsible use.",
    modules: 4,
  },
  {
    slug: "patient-communication-with-ai-assistance",
    title: "Patient Communication with AI Assistance",
    difficulty: "Beginner",
    duration: "2 hours",
    description:
      "Draft clearer counseling scripts and multilingual patient handouts with AI support, while keeping your clinical voice and judgment front and center.",
    modules: 4,
  },
  {
    slug: "evaluating-ai-tools-for-your-pharmacy",
    title: "Evaluating AI Tools for Your Pharmacy",
    difficulty: "Intermediate",
    duration: "3 hours",
    description:
      "A practical framework for vetting AI vendors and tools — data privacy, accuracy claims, integration effort, and total cost of ownership.",
    modules: 6,
  },
  {
    slug: "building-ai-governance-for-pharmacy-teams",
    title: "Building AI Governance for Pharmacy Teams",
    difficulty: "Advanced",
    duration: "3.5 hours",
    description:
      "Design policies and review processes so your team can adopt AI tools safely and consistently, with clear accountability at every step.",
    modules: 6,
  },
];
