"use client";

import { useState } from "react";
import type { FormEvent } from "react";

type Status = "idle" | "loading" | "success" | "error";

export default function NewsletterForm({
  variant = "light",
  className = "",
}: {
  variant?: "light" | "dark";
  className?: string;
}) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (!res.ok) throw new Error("Request failed");

      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
    }
  }

  const isDark = variant === "dark";

  if (status === "success") {
    return (
      <div
        className={`rounded-xl px-4 py-3 text-sm font-medium ${
          isDark
            ? "bg-white/10 text-mint"
            : "bg-teal-light text-teal-dark"
        } ${className}`}
        role="status"
      >
        You&apos;re subscribed. Watch your inbox for practical AI tips.
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`flex flex-col sm:flex-row gap-3 ${className}`}
      noValidate
    >
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        required
        placeholder="you@pharmacy.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className={`flex-1 rounded-full px-5 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-mint ${
          isDark
            ? "bg-white/10 text-white placeholder:text-white/50 border border-white/20"
            : "bg-white text-navy-dark placeholder:text-slate-400 border border-slate-200"
        }`}
      />
      <button
        type="submit"
        disabled={status === "loading"}
        className="rounded-full bg-mint px-6 py-3 text-sm font-semibold text-navy-dark transition-colors hover:bg-mint-dark disabled:opacity-60 whitespace-nowrap"
      >
        {status === "loading" ? "Subscribing…" : "Subscribe"}
      </button>
      {status === "error" && (
        <p className="text-sm text-red-300 sm:absolute" role="alert">
          Something went wrong. Please try again.
        </p>
      )}
    </form>
  );
}
