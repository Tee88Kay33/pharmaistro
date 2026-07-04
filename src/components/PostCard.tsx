import type { Post } from "@/data/posts";

const categoryColors: Record<Post["category"], string> = {
  "AI Tools": "bg-teal-light text-teal-dark",
  "Case Studies": "bg-navy/10 text-navy",
  "Practice Tips": "bg-mint/20 text-mint-dark",
  "Industry News": "bg-slate-100 text-slate-600",
};

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default function PostCard({ post }: { post: Post }) {
  return (
    <article className="group flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/50 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-teal/10 hover:border-teal/30">
      <span
        className={`inline-flex w-fit items-center rounded-full px-3 py-1 text-xs font-semibold ${categoryColors[post.category]}`}
      >
        {post.category}
      </span>

      <h3 className="text-lg font-bold text-navy-dark leading-snug">
        {post.title}
      </h3>

      <p className="text-sm text-slate-600 leading-relaxed flex-1">
        {post.excerpt}
      </p>

      <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs text-slate-500">
        <span>{formatDate(post.date)}</span>
        <span>{post.readTime}</span>
      </div>
    </article>
  );
}
