import Image from "next/image";
import Link from "next/link";

export function StorySection() {
  return (
    <section id="story" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-12 items-center">
        <div className="relative aspect-[4/5] rounded-3xl overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900&q=80"
            alt="Interior design consultation"
            fill
            className="object-cover"
            sizes="(max-width:1024px) 100vw, 50vw"
          />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-copper">
            From Concept to Creation
          </p>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-charcoal leading-tight">
            Your Home, Your Personal Style
          </h2>
          <p className="mt-6 text-walnut leading-relaxed">
            At Hari Om Furnishing House, we believe every room should reflect who you
            are. From traditional warmth to modern minimalism, our experts help
            you choose fabrics, furniture, and finishes that last — with service
            you can trust.
          </p>
          <p className="mt-4 text-walnut leading-relaxed">
            Visit our Durg showroom on Station Road or browse our weekly updated gallery
            online. New collections drop every week.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-block rounded-full bg-charcoal px-8 py-3.5 text-sm font-semibold text-cream hover:bg-walnut transition-colors"
          >
            Book a Consultation
          </Link>
        </div>
      </div>
    </section>
  );
}
