import { siteConfig } from "@/data/siteConfig";

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto py-10 px-4 space-y-8">
      <div className="flex flex-col sm:flex-row items-center gap-6 bg-white p-6 rounded-xl border border-slate-200">
        <img
          src={siteConfig.brokerPhoto}
          alt={siteConfig.brokerName}
          className="w-28 h-28 rounded-full object-cover"
        />
        <div>
          <h1 className="text-2xl font-bold">{siteConfig.brokerName}</h1>
          <p className="text-sm text-emerald-700 font-medium mb-2">{siteConfig.brandName}</p>
          <p className="text-slate-600 text-sm leading-relaxed">{siteConfig.aboutText}</p>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-bold mb-3">Areas We Deal In</h2>
        <div className="flex flex-wrap gap-2">
          {siteConfig.serviceAreas.map((area) => (
            <span key={area} className="bg-white border border-slate-200 px-3 py-1.5 rounded-full text-sm">
              {area}
            </span>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-xl font-bold mb-3">Client Reviews</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {siteConfig.reviews.map((rev) => (
            <div key={rev.name} className="bg-white p-4 rounded-xl border border-slate-200">
              <p className="text-sm text-slate-700 italic mb-2">"{rev.text}"</p>
              <p className="text-xs font-bold text-slate-900">— {rev.name}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
