"use client";

import { useState } from "react";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (email.trim()) setDone(true);
  }

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-charcoal text-cream">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="font-display text-3xl sm:text-4xl font-semibold">
          Get Furnishing Ideas Every Month
        </h2>
        <p className="mt-3 text-sand/80">
          Trends, new arrivals & exclusive offers. No spam — we promise.
        </p>

        {done ? (
          <p className="mt-8 text-copper font-medium">
            Thanks for subscribing! We&apos;ll be in touch.
          </p>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              required
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 rounded-full border border-sand/30 bg-charcoal px-5 py-3 text-sm text-cream placeholder:text-sand/50 focus:outline-none focus:border-copper"
            />
            <button
              type="submit"
              className="rounded-full bg-copper px-8 py-3 text-sm font-semibold hover:bg-copper/90 transition-colors"
            >
              Subscribe
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
