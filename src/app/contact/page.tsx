import { MapPin, Phone, Clock, ExternalLink } from "lucide-react";
import { site } from "@/lib/data";

export const metadata = {
  title: "Contact Us",
};

export default function ContactPage() {
  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-12">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-copper">
            Visit Us
          </p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-charcoal">
            We&apos;d Love to See You
          </h1>
          <p className="mt-4 text-walnut leading-relaxed">
            Walk into our furniture store on Station Road, Sindhi Colony — feel
            fabrics, see sofa samples, and get expert advice for your home.
          </p>

          <ul className="mt-10 space-y-6">
            <li className="flex gap-4">
              <MapPin className="text-copper shrink-0" size={22} />
              <div>
                <p className="font-semibold text-charcoal">Address</p>
                <p className="text-walnut text-sm mt-1">{site.address}</p>
              </div>
            </li>
            <li className="flex gap-4">
              <Phone className="text-copper shrink-0" size={22} />
              <div>
                <p className="font-semibold text-charcoal">Phone</p>
                <a
                  href={`tel:${site.phoneDial}`}
                  className="text-walnut text-sm mt-1 block hover:text-copper"
                >
                  {site.phone}
                </a>
              </div>
            </li>
            <li className="flex gap-4">
              <ExternalLink className="text-copper shrink-0" size={22} />
              <div>
                <p className="font-semibold text-charcoal">Google Maps</p>
                <a
                  href={site.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-walnut text-sm mt-1 block hover:text-copper"
                >
                  Open in Google Maps
                </a>
              </div>
            </li>
            <li className="flex gap-4">
              <Clock className="text-copper shrink-0" size={22} />
              <div>
                <p className="font-semibold text-charcoal">Opening Hours</p>
                <p className="text-walnut text-sm mt-1">{site.hours}</p>
              </div>
            </li>
          </ul>

          <a
            href={site.social.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-block rounded-full bg-[#25D366] px-8 py-3.5 text-sm font-semibold text-white hover:opacity-90"
          >
            Chat on WhatsApp
          </a>
        </div>

        <div className="rounded-3xl overflow-hidden bg-sand min-h-[400px] flex items-center justify-center">
          <iframe
            title="Store location map"
            src={site.mapsEmbedUrl}
            className="w-full h-full min-h-[400px] border-0 grayscale"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  );
}
