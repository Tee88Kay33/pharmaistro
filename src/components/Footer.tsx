import Link from "next/link";
import Logo from "./Logo";
import NewsletterForm from "./NewsletterForm";

const socials = [
  {
    name: "LinkedIn",
    href: "#",
    path: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.6c0-1.34-.02-3.06-1.87-3.06-1.87 0-2.16 1.46-2.16 2.96V21H9z",
  },
  {
    name: "X",
    href: "#",
    path: "M4 3h4.3l4 5.4L16.9 3H20l-6.4 7.7L20.4 21H16l-4.4-5.9L6.6 21H3.5l6.8-8.2z",
  },
  {
    name: "YouTube",
    href: "#",
    path: "M22 12s0-3.2-.4-4.7a3 3 0 0 0-2.1-2.1C17.9 4.8 12 4.8 12 4.8s-5.9 0-7.5.4A3 3 0 0 0 2.4 7.3C2 8.8 2 12 2 12s0 3.2.4 4.7a3 3 0 0 0 2.1 2.1c1.6.4 7.5.4 7.5.4s5.9 0 7.5-.4a3 3 0 0 0 2.1-2.1C22 15.2 22 12 22 12zM10 15.5v-7l6 3.5z",
  },
];

const columns = [
  {
    heading: "Explore",
    links: [
      { label: "Courses", href: "/courses" },
      { label: "Blog", href: "/blog" },
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-navy-dark text-white">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_0.8fr_1.2fr]">
          <div className="flex flex-col gap-4">
            <Logo variant="light" />
            <p className="text-sm text-white/60 max-w-xs">
              Helping pharmacy professionals build AI skills and integrate AI
              tools into daily practice.
            </p>
            <div className="flex gap-3 mt-2">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  aria-label={s.name}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-mint hover:text-navy-dark transition-colors"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.heading}>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-white/50 mb-4">
                {col.heading}
              </h4>
              <ul className="flex flex-col gap-3 text-sm">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-white/80 hover:text-mint transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white/50 mb-4">
              Stay in the loop
            </h4>
            <p className="text-sm text-white/60 mb-4">
              One practical AI tip for pharmacy teams, every other week.
            </p>
            <NewsletterForm variant="dark" />
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 flex flex-col gap-4">
          <p className="text-xs text-white/50 leading-relaxed max-w-3xl">
            Content on this site is for educational purposes only and does
            not constitute clinical advice.
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-white/40">
            <span>© {new Date().getFullYear()} Pharmaistro. All rights reserved.</span>
            <span>Empower to Innovate.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
