import type { GalleryItem } from "./types";
import productsData from "@/data/products.json";
import type { Product } from "./types";

const STORAGE_KEY = "hariom-gallery-items";

function seedFromProducts(): GalleryItem[] {
  return (productsData as Product[]).map((p, i) => ({
    id: `seed-${p.id}`,
    title: p.title,
    category: p.category,
    image: p.image,
    uploadedAt: new Date(Date.now() - i * 86400000).toISOString(),
  }));
}

export function getGalleryItems(): GalleryItem[] {
  if (typeof window === "undefined") return seedFromProducts();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return seedFromProducts();
    const parsed = JSON.parse(raw) as GalleryItem[];
    return parsed.length > 0 ? parsed : seedFromProducts();
  } catch {
    return seedFromProducts();
  }
}

export function saveGalleryItems(items: GalleryItem[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

export function addGalleryItems(newItems: GalleryItem[]): GalleryItem[] {
  const existing = getGalleryItems();
  const merged = [...newItems, ...existing];
  saveGalleryItems(merged);
  return merged;
}

export function getGalleryByCategory(categoryId: string | null): GalleryItem[] {
  const all = getGalleryItems();
  if (!categoryId || categoryId === "all") return all;
  return all.filter((item) => item.category === categoryId);
}
