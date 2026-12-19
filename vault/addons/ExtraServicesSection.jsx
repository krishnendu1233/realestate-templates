'use client';

import { Check, Languages, Layers } from 'lucide-react';
import { EXTRA_SERVICES, LANGUAGE_OPTIONS } from '@/data/vaultCatalog';
import { formatINR } from '@/pricing/quoteMath';

export function ExtraServicesSection({
  selectedServices,
  selectedLanguages,
  onToggleService,
  onToggleLanguage,
}) {
  const marqueeItems = [...LANGUAGE_OPTIONS, ...EXTRA_SERVICES];

  return (
    <section id="addons" className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="mb-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-emerald-400">
          03 · Add-On Stack
        </p>
        <h2 className="mt-1 text-2xl font-semibold text-white sm:text-3xl">
          Language packs & growth top-ups
        </h2>
      </div>

      <div className="mb-6 overflow-hidden rounded-xl border border-white/10 bg-[#090a0b] py-3">
        <div className="vault-marquee-track gap-2.5 px-2 font-mono text-xs text-zinc-400">
          {[...marqueeItems, ...marqueeItems].map((pill, i) => (
            <span
              key={`${pill.id}-${i}`}
              className="rounded-full border border-emerald-400/20 bg-emerald-400/5 px-3 py-1 opacity-80"
            >
              {pill.label} +{formatINR(pill.price)}
            </span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-[#0c0d0e] p-5">
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-white">
            <Languages size={16} className="text-emerald-400" />
            <span>Language Customization</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {LANGUAGE_OPTIONS.map((lang) => {
              const active = selectedLanguages.includes(lang.id);
              return (
                <button
                  key={lang.id}
                  type="button"
                  onClick={() => onToggleLanguage(lang.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition ${
                    active
                      ? 'border-emerald-400 bg-emerald-400 text-black'
                      : 'border-white/15 bg-black text-zinc-200 hover:border-emerald-400/50'
                  }`}
                >
                  {active && <Check size={13} />}
                  <span>{lang.label}</span>
                  <span className={active ? 'text-black/80' : 'text-emerald-400'}>
                    +{formatINR(lang.price)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#0c0d0e] p-5">
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-white">
            <Layers size={16} className="text-emerald-400" />
            <span>SEO, AEO, GEO & Brand Top-Ups</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {EXTRA_SERVICES.map((srv) => {
              const active = selectedServices.includes(srv.id);
              return (
                <button
                  key={srv.id}
                  type="button"
                  onClick={() => onToggleService(srv.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition ${
                    active
                      ? 'border-emerald-400 bg-emerald-400 text-black'
                      : 'border-white/15 bg-black text-zinc-200 hover:border-emerald-400/50'
                  }`}
                >
                  {active && <Check size={13} />}
                  <span>{srv.label}</span>
                  <span className={active ? 'text-black/80' : 'text-emerald-400'}>
                    +{formatINR(srv.price)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
