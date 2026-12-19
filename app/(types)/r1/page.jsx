

import Link from "next/link";
import { siteConfig, getWhatsAppLink } from "@/data/siteConfig";
import { MapPin, CheckCircle2 } from "lucide-react";

export default function HomePage() {
  const featured = siteConfig.properties.filter((p) => p.featured).slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <section className="bg-slate-900 text-white py-16 px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <p className="text-emerald-400 text-sm font-semibold uppercase tracking-wide mb-2">
            RERA Registered • {siteConfig.city}
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold leading-tight mb-6">
            Verified 2 & 3 BHK Homes in {siteConfig.city}
          </h1>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <Link
              href="/contact"
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-6 py-3.5 rounded-lg"
            >
              Book Free Site Visit
            </Link>
            <a
              href={getWhatsAppLink("Hi, I want to book a free site visit.")}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-slate-900 hover:bg-slate-100 font-semibold px-6 py-3.5 rounded-lg"
            >
              WhatsApp Now
            </a>
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="bg-white border-b border-slate-200 py-6 px-4">
        <div className="max-w-4xl mx-auto grid grid-cols-3 gap-4 text-center">
          {siteConfig.stats.map((stat) => (
            <div key={stat.label}>
              <div className="text-xl sm:text-2xl font-bold text-slate-900">{stat.value}</div>
              <div className="text-xs sm:text-sm text-slate-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Properties */}
      <section className="max-w-5xl mx-auto py-12 px-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Featured Properties</h2>
          <Link href="/r1/properties" className="text-emerald-700 font-medium text-sm">
            View All →
          </Link>
        </div>
        <div className="grid sm:grid-cols-3 gap-6">
          {featured.map((prop) => (
            <div key={prop.id} className="bg-white rounded-xl overflow-hidden shadow-sm border border-slate-200">
              <img src={prop.image} alt={prop.title} className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="font-bold text-lg">{prop.title}</h3>
                <p className="text-sm text-slate-600 flex items-center gap-1 mt-1">
                  <MapPin className="w-4 h-4 text-emerald-600" /> {prop.location}
                </p>
                <p className="text-emerald-700 font-bold mt-2">{prop.price}</p>
                <p className="text-xs text-slate-500 mb-4">{prop.size}</p>
                <a
                  href={getWhatsAppLink(`Hi, please share the brochure for ${prop.title} (${prop.location}).`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium py-2.5 rounded-lg"
                >
                  Get Brochure on WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}