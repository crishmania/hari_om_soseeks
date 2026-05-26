"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { getGalleryByCategory, getGalleryItems } from "@/lib/gallery-store";
import type { Category, GalleryItem } from "@/lib/types";
import { Grid3X3, Loader2 } from "lucide-react";

const PAGE_SIZE = 24;

interface GalleryClientProps {
  categories: Category[];
}

export function GalleryClient({ categories }: GalleryClientProps) {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") ?? "all";

  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [loading, setLoading] = useState(true);

  const loadItems = useCallback(() => {
    setLoading(true);
    const data = getGalleryByCategory(
      activeCategory === "all" ? null : activeCategory
    );
    setItems(data);
    setVisibleCount(PAGE_SIZE);
    setLoading(false);
  }, [activeCategory]);

  useEffect(() => {
    loadItems();
  }, [loadItems]);

  useEffect(() => {
    const cat = searchParams.get("category");
    if (cat) setActiveCategory(cat);
  }, [searchParams]);

  const visibleItems = useMemo(
    () => items.slice(0, visibleCount),
    [items, visibleCount]
  );

  const totalInStore = getGalleryItems().length;

  return (
    <div className="mt-10">
      <div className="flex flex-wrap gap-2 mb-8">
        <button
          type="button"
          onClick={() => setActiveCategory("all")}
          className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
            activeCategory === "all"
              ? "bg-charcoal text-cream"
              : "bg-white text-walnut hover:bg-sand"
          }`}
        >
          All ({totalInStore})
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setActiveCategory(cat.slug)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              activeCategory === cat.slug
                ? "bg-charcoal text-cream"
                : "bg-white text-walnut hover:bg-sand"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      <div className="mb-6 flex items-center gap-2 text-sm text-walnut">
        <Grid3X3 size={16} />
        <span>
          Showing {visibleItems.length} of {items.length} in this category
        </span>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="animate-spin text-copper" size={32} />
        </div>
      ) : (
        <>
          <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
            {visibleItems.map((item) => (
              <figure
                key={item.id}
                className="break-inside-avoid overflow-hidden rounded-xl bg-white shadow-sm group"
              >
                <div className="relative aspect-auto min-h-[180px]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={400}
                    height={500}
                    className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    loading="lazy"
                  />
                </div>
                <figcaption className="p-3">
                  <p className="text-sm font-medium text-charcoal line-clamp-1">
                    {item.title}
                  </p>
                  <p className="text-xs text-walnut capitalize">
                    {item.category.replace(/-/g, " ")}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>

          {visibleCount < items.length && (
            <div className="mt-12 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                className="rounded-full border border-charcoal px-8 py-3 text-sm font-semibold hover:bg-charcoal hover:text-cream transition-colors"
              >
                Load more ({items.length - visibleCount} remaining)
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
