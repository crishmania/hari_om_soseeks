export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  count: number;
}

export interface Product {
  id: string;
  title: string;
  category: string;
  image: string;
  featured: boolean;
  special: boolean;
  badge: string | null;
  description: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  uploadedAt: string;
}

export interface SiteConfig {
  brand: string;
  tagline: string;
  phone: string;
  phoneDial: string;
  whatsapp: string;
  address: string;
  city: string;
  hours: string;
  mapsEmbedUrl: string;
  mapsLink: string;
  social: {
    instagram: string;
    facebook: string;
    whatsapp: string;
  };
}
