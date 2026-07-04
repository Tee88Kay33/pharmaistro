import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import PostCard from "@/components/PostCard";
import NewsletterForm from "@/components/NewsletterForm";
import { posts } from "@/data/posts";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Practical AI guidance for pharmacy teams — tool roundups, case studies, practice tips, and industry news from Pharmaistro.",
  openGraph: {
    title: "Blog | Pharmaistro",
    description:
      "Practical AI guidance for pharmacy teams — tool roundups, case studies, practice tips, and industry news.",
  },
};

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default function BlogPage() {
  const featured = posts.find((p) => p.featured) ?? posts[0];
  const rest = posts.filter((p) => p.slug !== featured.slug);
  const categories = Array.from(new Set(posts.map((p) => p.category)));

  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <SectionHeading
        eyebrow="The Pharmaistro Blog"
        title="AI, explained for pharmacy people"
        description="Tool roundups, real-world case studies, and practice tips — written for people who have a shift to run, not a codebase to maintain."
        className="mb-10"
      />

      <div className="flex flex-wrap justify-center gap-2 mb-14">
        {categories.map((cat) => (
          <span
            key={cat}
            className="rounded-full border border-slate-200 px-4 py-1.5 text-xs font-semibold text-slate-500"
          >
            {cat}
          </span>
        ))}
      </div>

      {/* Featured post */}
      <article className="mb-16 grid gap-8 lg:grid-cols-[1.1fr_1fr] items-center rounded-3xl border border-slate-100 bg-gradient-to-br from-teal-light/70 to-white p-8 sm:p-10">
        <div className="flex flex-col gap-4">
          <span className="inline-flex w-fit items-center rounded-full bg-navy px-3 py-1 text-xs font-semibold text-white">
            Featured
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-navy-dark leading-snug text-balance">
            {featured.title}
          </h2>
          <p className="text-slate-600 leading-relaxed">{featured.excerpt}</p>
          <div className="flex items-center gap-4 text-xs text-slate-500">
            <span>{formatDate(featured.date)}</span>
            <span>·</span>
            <span>{featured.readTime}</span>
            <span>·</span>
            <span className="font-semibold text-teal-dark">{featured.category}</span>
          </div>
        </div>
        <div className="hidden lg:flex items-center justify-center">
          <div className="h-48 w-48 rounded-full bg-gradient-to-br from-navy via-teal to-mint opacity-90" />
        </div>
      </article>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mb-20">
        {rest.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>

      <div className="rounded-3xl bg-navy-dark px-8 py-14 sm:px-16 text-center flex flex-col items-center gap-5">
        <h2 className="w-full text-2xl sm:text-3xl font-bold text-white max-w-md mx-auto text-balance">
          One practical AI tip, every other week
        </h2>
        <p className="w-full text-white/70 max-w-md mx-auto">
          No spam, no hype — just what&apos;s actually working for pharmacy teams.
        </p>
        <NewsletterForm variant="dark" className="w-full max-w-md justify-center" />
      </div>
    </div>
  );
}
