import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { site } from "@/lib/data";

export function Hero() {
  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&q=85"
        alt="Luxury furnished living room"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-hero-gradient" />

      <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl">
          <p className="mb-4 inline-block rounded-full border border-cream/30 bg-charcoal/30 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-cream backdrop-blur-sm">
            Durg&apos;s Trusted Furniture & Furnishing Store
          </p>
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-semibold text-cream leading-[1.1] text-balance">
            Discover Furnishings That Feel Like Home
          </h1>
          <p className="mt-6 text-lg text-cream/85 max-w-lg leading-relaxed">
            {site.tagline}. Curated fabrics, sofas, curtains & more — crafted
            for spaces you love.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 rounded-full bg-copper px-8 py-4 text-sm font-semibold text-cream hover:bg-copper/90 transition-colors shadow-lg"
            >
              Explore Collections
              <ArrowRight size={18} />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-cream/50 bg-cream/10 px-8 py-4 text-sm font-semibold text-cream backdrop-blur-sm hover:bg-cream/20 transition-colors"
            >
              Visit Our Store
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden sm:flex gap-12 text-center text-cream/90">
        <div>
          <p className="font-display text-3xl font-semibold">500+</p>
          <p className="text-xs uppercase tracking-wider mt-1">Designs</p>
        </div>
        <div className="w-px bg-cream/30" />
        <div>
          <p className="font-display text-3xl font-semibold">25+</p>
          <p className="text-xs uppercase tracking-wider mt-1">Years Trust</p>
        </div>
        <div className="w-px bg-cream/30" />
        <div>
          <p className="font-display text-3xl font-semibold">6</p>
          <p className="text-xs uppercase tracking-wider mt-1">Categories</p>
        </div>
      </div>
    </section>
  );
}
