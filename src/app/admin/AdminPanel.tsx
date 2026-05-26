"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  addGalleryItems,
  getGalleryItems,
  saveGalleryItems,
} from "@/lib/gallery-store";
import { categories, products } from "@/lib/data";
import type { GalleryItem, Product } from "@/lib/types";
import {
  Check,
  ImagePlus,
  Star,
  Tag,
  Trash2,
  Upload,
} from "lucide-react";

export function AdminPanel() {
  const [galleryCount, setGalleryCount] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(categories[0].id);
  const [message, setMessage] = useState("");
  const [featuredIds, setFeaturedIds] = useState<string[]>([]);
  const [specialIds, setSpecialIds] = useState<string[]>([]);

  const refresh = useCallback(() => {
    setGalleryCount(getGalleryItems().length);
    setFeaturedIds(products.filter((p) => p.featured).map((p) => p.id));
    setSpecialIds(products.filter((p) => p.special).map((p) => p.id));
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  async function handleBulkUpload(files: FileList | null) {
    if (!files?.length) return;
    setUploading(true);
    setMessage("");

    const newItems: GalleryItem[] = [];
    const fileArray = Array.from(files).slice(0, 100);

    for (let i = 0; i < fileArray.length; i++) {
      const file = fileArray[i];
      const url = URL.createObjectURL(file);
      newItems.push({
        id: `upload-${Date.now()}-${i}`,
        title: file.name.replace(/\.[^.]+$/, ""),
        category: selectedCategory,
        image: url,
        uploadedAt: new Date().toISOString(),
      });
    }

    addGalleryItems(newItems);
    setUploading(false);
    setMessage(`Successfully added ${newItems.length} images to gallery.`);
    refresh();
  }

  function simulateWeeklyBatch() {
    setUploading(true);
    const batch: GalleryItem[] = Array.from({ length: 20 }, (_, i) => {
      const p = products[i % products.length] as Product;
      return {
        id: `batch-${Date.now()}-${i}`,
        title: `${p.title} — Week ${Math.ceil(Math.random() * 52)}`,
        category: categories[i % categories.length].id,
        image: p.image,
        uploadedAt: new Date().toISOString(),
      };
    });
    addGalleryItems(batch);
    setUploading(false);
    setMessage("Simulated weekly batch: 20 images added.");
    refresh();
  }

  function clearDemoGallery() {
    saveGalleryItems([]);
    setMessage("Gallery cleared. Refresh gallery page to re-seed.");
    refresh();
  }

  function toggleFeatured(id: string) {
    setFeaturedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
    setMessage(
      "In production: saves to database and updates homepage instantly."
    );
  }

  function toggleSpecial(id: string) {
    setSpecialIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
    setMessage(
      "In production: saves to database and updates specials section."
    );
  }

  return (
    <div>
      <h1 className="font-display text-4xl font-semibold text-charcoal">
        Admin Panel
      </h1>
      <p className="mt-2 text-walnut">
        Upload images, assign categories, and control homepage featured &
        special products.
      </p>

      <div className="mt-8 grid sm:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <p className="text-3xl font-display font-semibold text-copper">
            {galleryCount}
          </p>
          <p className="text-sm text-walnut mt-1">Images in gallery</p>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <p className="text-3xl font-display font-semibold text-copper">
            {featuredIds.length}
          </p>
          <p className="text-sm text-walnut mt-1">Featured on homepage</p>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <p className="text-3xl font-display font-semibold text-copper">
            {specialIds.length}
          </p>
          <p className="text-sm text-walnut mt-1">Special offers</p>
        </div>
      </div>

      {message && (
        <p className="mt-6 rounded-xl bg-sage/20 text-sage px-4 py-3 text-sm flex items-center gap-2">
          <Check size={16} />
          {message}
        </p>
      )}

      <section className="mt-10 rounded-2xl bg-white p-6 sm:p-8 shadow-sm">
        <h2 className="font-display text-2xl font-semibold flex items-center gap-2">
          <Upload size={22} />
          Bulk Image Upload
        </h2>
        <p className="mt-2 text-sm text-walnut">
          Select up to 100 images at once. Assign a default category for the
          batch.
        </p>

        <div className="mt-6">
          <label className="block text-sm font-medium mb-2">Category</label>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full max-w-xs rounded-xl border border-sand bg-cream px-4 py-2.5 text-sm"
          >
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <label className="mt-6 flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-sand bg-cream/50 px-6 py-12 cursor-pointer hover:border-copper transition-colors">
          <ImagePlus size={40} className="text-copper mb-3" />
          <span className="text-sm font-semibold">
            Drop images here or click to browse
          </span>
          <span className="text-xs text-walnut mt-1">
            JPG, PNG, WebP — up to 100 files
          </span>
          <input
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            disabled={uploading}
            onChange={(e) => handleBulkUpload(e.target.files)}
          />
        </label>

        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={simulateWeeklyBatch}
            disabled={uploading}
            className="rounded-full bg-charcoal px-5 py-2.5 text-sm font-semibold text-cream hover:bg-walnut disabled:opacity-50"
          >
            Simulate weekly batch (20 images)
          </button>
          <button
            type="button"
            onClick={clearDemoGallery}
            className="rounded-full border border-red-300 px-5 py-2.5 text-sm font-semibold text-red-700 hover:bg-red-50 flex items-center gap-2"
          >
            <Trash2 size={16} />
            Clear gallery
          </button>
          <Link
            href="/gallery"
            className="rounded-full border border-charcoal px-5 py-2.5 text-sm font-semibold hover:bg-charcoal hover:text-cream transition-colors"
          >
            View gallery →
          </Link>
        </div>
      </section>

      <section className="mt-10 rounded-2xl bg-white p-6 sm:p-8 shadow-sm">
        <h2 className="font-display text-2xl font-semibold flex items-center gap-2">
          <Star size={22} />
          Homepage Spotlight
        </h2>
        <p className="mt-2 text-sm text-walnut">
          Toggle which products appear as Featured or Special on the landing
          page.
        </p>

        <ul className="mt-6 space-y-4">
          {products.map((product) => (
            <li
              key={product.id}
              className="flex flex-col sm:flex-row sm:items-center gap-4 rounded-xl border border-sand/60 p-4"
            >
              <div className="relative h-16 w-16 shrink-0 rounded-lg overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-charcoal truncate">
                  {product.title}
                </p>
                <p className="text-xs text-walnut capitalize">
                  {product.category.replace(/-/g, " ")}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => toggleFeatured(product.id)}
                  className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${
                    featuredIds.includes(product.id)
                      ? "bg-copper text-cream"
                      : "bg-sand text-walnut"
                  }`}
                >
                  <Star size={14} />
                  Featured
                </button>
                <button
                  type="button"
                  onClick={() => toggleSpecial(product.id)}
                  className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${
                    specialIds.includes(product.id)
                      ? "bg-sage text-cream"
                      : "bg-sand text-walnut"
                  }`}
                >
                  <Tag size={14} />
                  Special
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
