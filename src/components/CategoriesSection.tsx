import Image from "next/image";
import Link from "next/link";
import { categories } from "@/lib/data";
import { ArrowUpRight } from "lucide-react";

export function CategoriesSection() {
  return (
    <section id="categories" className="py-20 px-4 sm:px-6 lg:px-8 bg-sand/40">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-copper">
          Shop by Category
        </p>
        <h2 className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-charcoal">
          Discover Luxury
        </h2>
        <p className="mt-3 text-walnut max-w-lg">
          Browse hundreds of new designs every week — organised by category for
          your customers.
        </p>

        <div className="mt-12 grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/gallery?category=${cat.slug}`}
              className="group relative overflow-hidden rounded-2xl aspect-[4/5] sm:aspect-[3/4]"
            >
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width:768px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 text-cream">
                <div className="flex items-end justify-between gap-2">
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold">
                      {cat.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-cream/75 mt-1">
                      {cat.count}+ designs
                    </p>
                  </div>
                  <ArrowUpRight
                    size={20}
                    className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 text-sm font-semibold text-copper hover:underline"
          >
            View all collections
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
