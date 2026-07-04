import type { Metadata } from "next";
import Button from "@/components/Button";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact & Get Started",
  description:
    "Get in touch with Pharmaistro or enroll in a course today. We respond to every message within one business day.",
  openGraph: {
    title: "Contact & Get Started | Pharmaistro",
    description:
      "Get in touch with Pharmaistro or enroll in a course today.",
  },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-20">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.2fr]">
        <div className="flex flex-col gap-6">
          <span className="text-sm font-semibold uppercase tracking-wider text-teal">
            Get Started
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-navy-dark tracking-tight text-balance">
            Let&apos;s get you started with AI.
          </h1>
          <p className="text-slate-600 leading-relaxed">
            Whether you have a question about a course, want a demo for your
            pharmacy team, or you&apos;re ready to enroll — send us a message
            and we&apos;ll point you in the right direction.
          </p>

          <div className="rounded-2xl bg-teal-light p-6 flex flex-col gap-3">
            <h3 className="font-bold text-navy-dark">Ready to enroll now?</h3>
            <p className="text-sm text-slate-600">
              Skip the form and jump straight into the course catalog.
            </p>
            <Button href="/courses" className="self-start">
              Explore Courses
            </Button>
          </div>

          <div className="text-sm text-slate-500">
            <p>Prefer email? Reach us directly at</p>
            <a href="mailto:hello@pharmaistro.com" className="font-semibold text-teal-dark">
              hello@pharmaistro.com
            </a>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-100 bg-white p-8 shadow-sm shadow-slate-200/50">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
