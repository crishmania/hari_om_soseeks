"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ProductCard } from "./ProductCard";
import type { Product } from "@/lib/types";
import { Sparkles, Tag } from "lucide-react";

export function FeaturedSection() {
  const [featured, setFeatured] = useState<Product[]>([]);
  const [special, setSpecial] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/spotlight")
      .then((res) => res.json())
      .then((data: { featured: Product[]; special: Product[] }) => {
        setFeatured(data.featured);
        setSpecial(data.special);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <section className="py-20 px-4">
        <div className="mx-auto max-w-7xl animate-pulse space-y-8">
          <div className="h-8 bg-sand rounded w-64" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-[4/3] bg-sand rounded-2xl" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center gap-2 text-copper mb-2">
            <Sparkles size={18} />
            <span className="text-xs font-semibold uppercase tracking-widest">
              Dynamic — Updated by Admin
            </span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-semibold text-charcoal">
            Featured Collections
          </h2>
          <p className="mt-3 text-walnut max-w-xl">
            Hand-picked highlights for your homepage. Change anytime from the
            admin panel — no developer needed.
          </p>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((product, index) => (
              <div
                key={product.id}
                className={index === 0 ? "sm:col-span-2 sm:row-span-1" : ""}
              >
                <ProductCard
                  product={product}
                  size={index === 0 ? "large" : "default"}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center gap-2 text-sage mb-2">
            <Tag size={18} />
            <span className="text-xs font-semibold uppercase tracking-widest">
              This Week&apos;s Specials
            </span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-semibold text-charcoal">
            Offers & Limited Editions
          </h2>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {special.map((product) => (
              <article
                key={product.id}
                className="relative overflow-hidden rounded-3xl group"
              >
                <div className="aspect-[16/10] relative">
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width:768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-8 text-cream max-w-sm">
                    {product.badge && (
                      <span className="inline-block mb-2 rounded bg-copper px-2 py-0.5 text-[10px] font-bold uppercase">
                        {product.badge}
                      </span>
                    )}
                    <h3 className="font-display text-2xl font-semibold">
                      {product.title}
                    </h3>
                    <p className="mt-2 text-sm text-cream/80">
                      {product.description}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
