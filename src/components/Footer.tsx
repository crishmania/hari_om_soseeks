import Link from "next/link";
import { Instagram, Facebook, MapPin, Phone } from "lucide-react";
import { site } from "@/lib/data";

export function Footer() {
  return (
    <footer className="bg-charcoal text-cream mt-16">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-3xl font-semibold">Hari Om</p>
            <p className="mt-1 text-sm text-sand/80 uppercase tracking-widest">
              Furnishing House · Durg
            </p>
            <p className="mt-4 text-sm text-sand/70 leading-relaxed">
              {site.tagline}. Premium fabrics, sofas & interiors since 1998.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-copper mb-4">
              Shop
            </h3>
            <ul className="space-y-2 text-sm text-sand/80">
              <li>
                <Link href="/gallery" className="hover:text-cream">
                  All Collections
                </Link>
              </li>
              <li>
                <Link href="/#categories" className="hover:text-cream">
                  Categories
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-cream">
                  Visit Store
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-copper mb-4">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-sand/80">
              <li className="flex gap-2">
                <MapPin size={16} className="shrink-0 text-copper mt-0.5" />
                {site.address}
              </li>
              <li className="flex gap-2">
                <Phone size={16} className="shrink-0 text-copper" />
                <a href={`tel:${site.phoneDial}`} className="hover:text-cream">
                  {site.phone}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-copper mb-4">
              Hours
            </h3>
            <p className="text-sm text-sand/80">{site.hours}</p>
            <div className="mt-6 flex gap-4">
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-sand/30 p-2 hover:border-copper hover:text-copper transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href={site.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-sand/30 p-2 hover:border-copper hover:text-copper transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-sand/20 pt-8 flex flex-col sm:flex-row justify-between gap-4 text-xs text-sand/50">
          <p>© {new Date().getFullYear()} {site.brand}. Demo for client preview.</p>
          <p>
            Demo URL:{" "}
            <a
              href="https://hariomdemo.soseeks.com"
              className="text-copper hover:underline"
            >
              hariomdemo.soseeks.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
