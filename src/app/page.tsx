import Button from "@/components/Button";
import SectionHeading from "@/components/SectionHeading";
import HeroIllustration from "@/components/HeroIllustration";
import Avatar from "@/components/Avatar";
import { testimonials, stats } from "@/data/testimonials";

const benefits = [
  {
    title: "Save hours every week",
    description:
      "Draft patient handouts, refill correspondence, and admin paperwork in minutes instead of hours, without losing your clinical voice.",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
        <path d="M12 7v5l3.5 2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  {
    title: "Catch what's easy to miss",
    description:
      "Use AI as a second set of eyes on interaction checks and dosing reviews — a safety net, never a replacement for your judgment.",
    icon: (
      <>
        <path
          d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  {
    title: "Communicate more clearly",
    description:
      "Turn dense clinical language into counseling scripts and handouts patients actually understand, in the languages they speak.",
    icon: (
      <>
        <path
          d="M4 5h16v10H8l-4 4z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </>
    ),
  },
  {
    title: "Stay ahead in your career",
    description:
      "AI fluency is quickly becoming a baseline expectation in pharmacy. Build it deliberately now, on your own terms.",
    icon: (
      <>
        <path
          d="M4 17l5-5 4 4 7-8"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M15 8h5v5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-teal-light/60 to-white">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28 grid gap-16 lg:grid-cols-2 lg:items-center">
          <div className="flex flex-col gap-6 text-center lg:text-left items-center lg:items-start">
            <span className="inline-flex items-center rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-teal-dark shadow-sm border border-teal/10">
              Empower to Innovate
            </span>
            <h1 className="w-full text-4xl sm:text-5xl font-bold tracking-tight text-navy-dark leading-tight text-balance">
              Empowering Pharmacy Professionals to Innovate with AI
            </h1>
            <p className="w-full text-lg text-slate-600 max-w-lg text-balance">
              Pharmaistro teaches pharmacists, technicians, and students how
              to use AI tools with confidence and care — no technical
              background required.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Button href="/courses" size="lg">
                Explore Courses
              </Button>
              <Button href="/blog" variant="ghost" size="lg">
                Read the Blog
              </Button>
            </div>
          </div>

          <HeroIllustration />
        </div>
      </section>

      {/* STATS */}
      <section className="border-y border-slate-100 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-10 grid grid-cols-2 sm:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center text-center gap-1">
              <span className="text-3xl font-bold text-navy-dark">{stat.value}</span>
              <span className="text-sm text-slate-500">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* WHY AI IN PHARMACY */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <SectionHeading
          eyebrow="Why it matters"
          title="Why AI in Pharmacy?"
          description="AI is already showing up in dispensing software, insurance portals, and clinical decision support. Understanding it isn't optional anymore — it's part of practicing well."
          className="mb-14"
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="flex flex-col gap-4 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm shadow-slate-200/40"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-light text-teal-dark">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  {benefit.icon}
                </svg>
              </div>
              <h3 className="font-bold text-navy-dark">{benefit.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-mist py-24">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="Trusted by pharmacy teams"
            title="What learners are saying"
            className="mb-14"
          />
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <figure
                key={t.name}
                className="flex flex-col gap-5 rounded-2xl bg-white p-7 shadow-sm shadow-slate-200/50 border border-slate-100"
              >
                <blockquote className="text-sm text-slate-600 leading-relaxed flex-1">
                  “{t.quote}”
                </blockquote>
                <figcaption className="flex items-center gap-3">
                  <Avatar name={t.name} index={i} />
                  <div>
                    <p className="font-semibold text-navy-dark text-sm">{t.name}</p>
                    <p className="text-xs text-slate-500">{t.role}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="relative overflow-hidden rounded-3xl bg-navy-dark px-8 py-16 sm:px-16 text-center flex flex-col items-center gap-6">
          <div className="absolute -top-16 -right-16 h-64 w-64 rounded-full bg-teal/30 blur-3xl" />
          <div className="absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-mint/20 blur-3xl" />
          <h2 className="relative w-full text-3xl sm:text-4xl font-bold text-white max-w-xl mx-auto text-balance">
            Ready to build AI skills you can actually use tomorrow?
          </h2>
          <p className="relative w-full text-white/70 max-w-lg mx-auto">
            Join thousands of pharmacy professionals already learning with Pharmaistro.
          </p>
          <div className="relative flex flex-col sm:flex-row gap-4">
            <Button href="/courses" size="lg">
              Explore Courses
            </Button>
            <Button href="/contact" variant="secondary" size="lg" className="bg-white/10 hover:bg-white/20">
              Get Started
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
