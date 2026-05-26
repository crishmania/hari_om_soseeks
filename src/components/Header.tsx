"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { site } from "@/lib/data";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/gallery", label: "Collections" },
  { href: "/#categories", label: "Categories" },
  { href: "/#story", label: "Our Story" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 glass shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex flex-col">
          <span className="font-display text-2xl font-semibold tracking-tight text-charcoal group-hover:text-copper transition-colors">
            Hari Om
          </span>
          <span className="text-[10px] uppercase tracking-[0.25em] text-walnut">
            Furnishing House
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-walnut hover:text-copper transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/admin"
            className="rounded-full border border-charcoal/20 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-charcoal hover:bg-charcoal hover:text-cream transition-colors"
          >
            Admin Demo
          </Link>
        </nav>

        <button
          type="button"
          className="md:hidden p-2 text-charcoal"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <nav className="md:hidden border-t border-sand/60 bg-cream px-4 py-4 flex flex-col gap-3">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="py-2 text-sm font-medium text-walnut"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/admin"
            onClick={() => setOpen(false)}
            className="py-2 text-sm font-semibold text-copper"
          >
            Admin Demo
          </Link>
          <a
            href={`tel:${site.phoneDial}`}
            className="py-2 text-sm text-copper font-medium"
          >
            {site.phone}
          </a>
        </nav>
      )}
    </header>
  );
}
