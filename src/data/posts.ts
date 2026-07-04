export type PostCategory =
  | "AI Tools"
  | "Case Studies"
  | "Practice Tips"
  | "Industry News";

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: PostCategory;
  date: string;
  readTime: string;
  featured?: boolean;
};

export const posts: Post[] = [
  {
    slug: "why-pharmacists-need-ai-literacy-now",
    title: "Why Pharmacists Need AI Literacy Now, Not in Five Years",
    excerpt:
      "AI tools are already showing up in dispensing software, insurance portals, and clinical decision support — whether or not your pharmacy chose them. Here's why waiting to learn is the riskier option.",
    category: "Industry News",
    date: "2026-06-28",
    readTime: "6 min read",
    featured: true,
  },
  {
    slug: "five-ai-tools-worth-trying-this-month",
    title: "5 AI Tools Worth Trying in Your Pharmacy This Month",
    excerpt:
      "From drafting patient handouts to summarizing drug monographs, these five tools have the shortest learning curve and the clearest payoff for community pharmacy teams.",
    category: "AI Tools",
    date: "2026-06-21",
    readTime: "5 min read",
  },
  {
    slug: "case-study-cutting-refill-callbacks",
    title: "Case Study: How One Independent Pharmacy Cut Refill Callbacks by 30%",
    excerpt:
      "A closer look at how a two-location independent pharmacy used an AI-assisted triage workflow to reduce phone volume without adding staff.",
    category: "Case Studies",
    date: "2026-06-14",
    readTime: "7 min read",
  },
  {
    slug: "writing-prompts-that-dont-hallucinate",
    title: "Writing Prompts That Don't Invite Hallucinations",
    excerpt:
      "Specificity is the difference between a useful AI draft and a confidently wrong one. A few structural habits that make clinical prompting safer.",
    category: "Practice Tips",
    date: "2026-06-07",
    readTime: "4 min read",
  },
  {
    slug: "what-pharmacy-boards-are-saying-about-ai",
    title: "What State Pharmacy Boards Are Saying About AI Use",
    excerpt:
      "A roundup of emerging guidance from state boards of pharmacy on AI-assisted documentation, verification requirements, and liability considerations.",
    category: "Industry News",
    date: "2026-05-30",
    readTime: "8 min read",
  },
  {
    slug: "ai-and-medication-therapy-management",
    title: "Where AI Actually Helps in Medication Therapy Management",
    excerpt:
      "MTM sessions are dense with information. Here's where AI-assisted summarization genuinely saves time — and where it still falls short.",
    category: "Case Studies",
    date: "2026-05-22",
    readTime: "6 min read",
  },
  {
    slug: "three-things-to-check-before-trusting-ai-output",
    title: "Three Things to Check Before You Trust Any AI Output",
    excerpt:
      "A short checklist pharmacy staff can run through in under a minute before acting on an AI-generated summary, draft, or recommendation.",
    category: "Practice Tips",
    date: "2026-05-15",
    readTime: "3 min read",
  },
];
