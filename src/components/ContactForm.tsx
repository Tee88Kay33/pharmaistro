"use client";

import { useState } from "react";
import type { FormEvent } from "react";

type Status = "idle" | "loading" | "success";

const roles = ["Pharmacist", "Technician", "Student", "Other"];

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");

    // Front-end stub: no backend wired up yet. Swap for a real submit
    // handler (API route, form service, CRM webhook) when ready.
    setTimeout(() => setStatus("success"), 600);
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-teal/20 bg-teal-light px-6 py-10 text-center flex flex-col items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-teal text-white">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M20 6 9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h3 className="text-lg font-bold text-navy-dark">Message sent</h3>
        <p className="text-sm text-slate-600 max-w-sm">
          Thanks for reaching out — someone from the Pharmaistro team will
          get back to you within one business day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="name" className="text-sm font-semibold text-navy-dark">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-teal"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-sm font-semibold text-navy-dark">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-teal"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="role" className="text-sm font-semibold text-navy-dark">
          I am a...
        </label>
        <select
          id="role"
          name="role"
          required
          defaultValue=""
          className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-teal bg-white"
        >
          <option value="" disabled>
            Select one
          </option>
          {roles.map((role) => (
            <option key={role} value={role}>
              {role}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="message" className="text-sm font-semibold text-navy-dark">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Tell us what you're hoping to learn or how we can help..."
          className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-teal resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="rounded-full bg-mint px-6 py-3 text-sm font-semibold text-navy-dark transition-colors hover:bg-mint-dark disabled:opacity-60 self-start"
      >
        {status === "loading" ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}
