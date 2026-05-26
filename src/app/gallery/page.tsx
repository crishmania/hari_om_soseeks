import { Suspense } from "react";
import { GalleryClient } from "./GalleryClient";
import { categories } from "@/lib/data";
import { Loader2 } from "lucide-react";

export const metadata = {
  title: "Collections",
};

export default function GalleryPage() {
  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-copper">
          Our Gallery
        </p>
        <h1 className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-charcoal">
          Browse by Category
        </h1>
        <p className="mt-3 text-walnut max-w-2xl">
          Designed to handle 100+ new images every week. Filter by category,
          lazy-load for speed, and infinite scroll for easy browsing.
        </p>
        <Suspense
          fallback={
            <div className="flex justify-center py-20">
              <Loader2 className="animate-spin text-copper" size={32} />
            </div>
          }
        >
          <GalleryClient categories={categories} />
        </Suspense>
      </div>
    </div>
  );
}
