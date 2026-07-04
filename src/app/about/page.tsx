import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import Button from "@/components/Button";

export const metadata: Metadata = {
  title: "About",
  description:
    "Pharmaistro's mission is to empower pharmacy professionals to innovate with AI. Learn the story behind the platform and why AI literacy matters for pharmacy's future.",
  openGraph: {
    title: "About | Pharmaistro",
    description:
      "Pharmaistro's mission is to empower pharmacy professionals to innovate with AI.",
  },
};

const pillars = [
  {
    title: "Built for practice, not theory",
    description:
      "Every lesson maps to a real task pharmacy professionals already do — reviewing interactions, counseling patients, managing paperwork.",
  },
  {
    title: "No technical background assumed",
    description:
      "We explain concepts the way we'd explain a new medication class: clearly, with context, and without unnecessary jargon.",
  },
  {
    title: "Judgment stays with you",
    description:
      "AI is taught as a tool that supports clinical judgment, never a replacement for it. Verification is part of every workflow we teach.",
  },
];

export default function AboutPage() {
  return (
    <div>
      {/* MISSION */}
      <section className="bg-gradient-to-b from-teal-light/60 to-white">
        <div className="mx-auto max-w-3xl px-6 py-24 text-center flex flex-col items-center gap-6">
          <span className="text-sm font-semibold uppercase tracking-wider text-teal">
            Our mission
          </span>
          <h1 className="w-full text-4xl sm:text-5xl font-bold text-navy-dark tracking-tight text-balance">
            Empower to Innovate.
          </h1>
          <p className="w-full text-lg text-slate-600 text-balance">
            We believe pharmacy professionals shouldn&apos;t have to choose
            between staying clinically excellent and keeping up with
            technology. Pharmaistro exists to make sure they never have to.
          </p>
        </div>
      </section>

      {/* STORY */}
      <section className="mx-auto max-w-3xl px-6 py-20">
        <SectionHeading eyebrow="Our story" title="Why we started Pharmaistro" align="left" className="mb-8" />
        <div className="flex flex-col gap-5 text-slate-600 leading-relaxed">
          <p>
            Pharmaistro started with a simple observation: AI tools were
            showing up everywhere in pharmacy — inside dispensing software,
            insurance portals, and clinical decision support — but almost no
            training existed to help the people using them understand what
            was actually happening under the hood.
          </p>
          <p>
            Most AI education was built for developers and data scientists.
            Pharmacists, technicians, and students were left to figure it out
            on their own, often through trial and error on live patient
            work. That gap felt both unnecessary and, frankly, a little
            risky.
          </p>
          <p>
            So we built the training we wished existed: grounded in real
            pharmacy workflows, written in plain language, and honest about
            both what AI can do well and where it still needs a human
            checking its work. No hype, no jargon — just practical skill
            building for people with patients to take care of.
          </p>
        </div>
      </section>

      {/* WHY IT MATTERS */}
      <section className="bg-mist py-20">
        <div className="mx-auto max-w-5xl px-6">
          <SectionHeading
            eyebrow="Looking ahead"
            title="Why AI literacy matters for pharmacy's future"
            description="The profession is changing quickly. The pharmacists and technicians who understand these tools early will shape how they get used — instead of just reacting to them."
            className="mb-14"
          />
          <div className="grid gap-6 md:grid-cols-3">
            {pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-2xl bg-white p-7 border border-slate-100 shadow-sm shadow-slate-200/40"
              >
                <h3 className="font-bold text-navy-dark mb-3">{pillar.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-3xl px-6 py-20 text-center flex flex-col items-center gap-6">
        <h2 className="w-full text-3xl font-bold text-navy-dark text-balance">
          Curious what this looks like in practice?
        </h2>
        <div className="flex flex-col sm:flex-row gap-4">
          <Button href="/courses" size="lg">
            Explore Courses
          </Button>
          <Button href="/contact" variant="ghost" size="lg">
            Get in Touch
          </Button>
        </div>
      </section>
    </div>
  );
}
