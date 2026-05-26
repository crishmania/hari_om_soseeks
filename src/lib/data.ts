import categoriesData from "@/data/categories.json";
import productsData from "@/data/products.json";
import siteData from "@/data/site.json";
import type { Category, Product, SiteConfig } from "./types";

export const site = siteData as SiteConfig;
export const categories = categoriesData as Category[];
export const products = productsData as Product[];

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getSpecialProducts(): Product[] {
  return products.filter((p) => p.special);
}

export function getProductsByCategory(categoryId: string): Product[] {
  return products.filter((p) => p.category === categoryId);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

/** Simulates admin-controlled homepage spotlight — rotates weekly in production */
export function getHomepageSpotlight(): {
  featured: Product[];
  special: Product[];
} {
  const featured = getFeaturedProducts().slice(0, 4);
  const special = getSpecialProducts().slice(0, 3);
  return { featured, special };
}
