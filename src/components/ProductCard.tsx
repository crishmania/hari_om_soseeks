import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/types";

interface ProductCardProps {
  product: Product;
  size?: "default" | "large";
}

export function ProductCard({ product, size = "default" }: ProductCardProps) {
  const isLarge = size === "large";

  return (
    <Link
      href={`/gallery?category=${product.category}`}
      className="group block overflow-hidden rounded-2xl bg-white shadow-sm hover:shadow-xl transition-all duration-300"
    >
      <div
        className={`relative overflow-hidden ${isLarge ? "aspect-[4/5]" : "aspect-[4/3]"}`}
      >
        <Image
          src={product.image}
          alt={product.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes={isLarge ? "(max-width:768px) 100vw, 40vw" : "(max-width:768px) 50vw, 25vw"}
        />
        {product.badge && (
          <span className="absolute top-4 left-4 rounded-full bg-charcoal/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-cream">
            {product.badge}
          </span>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
      <div className="p-4 sm:p-5">
        <h3
          className={`font-display font-semibold text-charcoal group-hover:text-copper transition-colors ${isLarge ? "text-2xl" : "text-lg"}`}
        >
          {product.title}
        </h3>
        <p className="mt-1 text-sm text-walnut line-clamp-2">
          {product.description}
        </p>
      </div>
    </Link>
  );
}
