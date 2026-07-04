"use client";

import Link from "next/link";
import { useState } from "react";
import Logo from "./Logo";
import Button from "./Button";

const links = [
  { href: "/", label: "Home" },
  { href: "/courses", label: "Courses" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/90 backdrop-blur">
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4"
        aria-label="Primary"
      >
        <Link href="/" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <ul className="hidden md:flex items-center gap-8 text-sm font-semibold text-navy-dark">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="hover:text-teal transition-colors">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <Button href="/contact" size="md">
            Get Started
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className="md:hidden inline-flex flex-col justify-center gap-1.5 h-10 w-10 items-center"
        >
          <span
            className={`block h-0.5 w-6 bg-navy-dark transition-transform ${open ? "translate-y-2 rotate-45" : ""}`}
          />
          <span
            className={`block h-0.5 w-6 bg-navy-dark transition-opacity ${open ? "opacity-0" : ""}`}
          />
          <span
            className={`block h-0.5 w-6 bg-navy-dark transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`}
          />
        </button>
      </nav>

      {open && (
        <div className="md:hidden border-t border-slate-100 bg-white px-6 py-6">
          <ul className="flex flex-col gap-5 text-base font-semibold text-navy-dark">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} onClick={() => setOpen(false)}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Button href="/contact" size="md" className="mt-6 w-full">
            Get Started
          </Button>
        </div>
      )}
    </header>
  );
}
