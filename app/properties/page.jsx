import { siteConfig, getWhatsAppLink } from "@/data/siteConfig";
import { MapPin } from "lucide-react";

export default function PropertiesPage() {
  return (
    <div className="max-w-5xl mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold mb-2">Available Properties</h1>
      <p className="text-slate-600 mb-8">Verified listings across {siteConfig.city}.</p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {siteConfig.properties.map((prop) => (
          <div key={prop.id} className="bg-white rounded-xl overflow-hidden shadow-sm border border-slate-200">
            <img src={prop.image} alt={prop.title} className="w-full h-48 object-cover" />
            <div className="p-4">
              <h2 className="font-bold text-lg">{prop.title}</h2>
              <p className="text-sm text-slate-600 flex items-center gap-1 mt-1">
                <MapPin className="w-4 h-4 text-emerald-600" /> {prop.location}
              </p>
              <p className="text-emerald-700 font-bold mt-2">{prop.price}</p>
              <p className="text-xs text-slate-500 mb-4">{prop.size}</p>
              <a
                href={getWhatsAppLink(`Hi, please send the brochure and price sheet for ${prop.title}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium py-2.5 rounded-lg"
              >
                Get Brochure on WhatsApp
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
