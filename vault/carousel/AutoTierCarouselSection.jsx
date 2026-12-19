'use client';

import { useEffect, useState } from 'react';
import { Pause, Play, Sparkles } from 'lucide-react';
import { VAULT_TEMPLATES } from '@/data/vaultCatalog';
import { formatINR, getTemplateById } from '@/pricing/quoteMath';

export function AutoTierCarouselSection({ activeTemplateId, onChangeTemplate, onBuildCurrent }) {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => {
      const idx = VAULT_TEMPLATES.findIndex((t) => t.id === activeTemplateId);
      const next = VAULT_TEMPLATES[(idx + 1) % VAULT_TEMPLATES.length];
      onChangeTemplate(next.id);
    }, 1500);
    return () => clearInterval(timer);
  }, [activeTemplateId, paused, onChangeTemplate]);

  const current = getTemplateById(VAULT_TEMPLATES, activeTemplateId);

  return (
    <section
      id="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="mx-auto max-w-5xl px-4 py-10 sm:px-6"
    >
      <div className="rounded-2xl border border-emerald-400/30 bg-[#0c0f0e] p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-emerald-400">
              02 · 1.5s Auto Deck
            </p>
            <h2 className="mt-1 text-xl font-semibold text-white sm:text-2xl">
              Context-aware tier switcher
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 font-mono text-xs text-zinc-300 hover:border-emerald-400/50"
          >
            {paused ? <Play size={13} /> : <Pause size={13} />}
            <span>{paused ? 'Resume 1.5s' : 'Pause 1.5s'}</span>
          </button>
        </div>

        <div className="mt-6 flex flex-col items-stretch justify-between gap-5 sm:flex-row sm:items-center">
          <div className="flex-1 rounded-xl border border-white/10 bg-black p-5">
            <div className="flex items-center gap-2 font-mono text-xs text-emerald-400">
              <Sparkles size={13} />
              <span>CURRENT: {current.code}</span>
              <span className="text-zinc-600">·</span>
              <span className="uppercase text-zinc-400">{current.status}</span>
            </div>
            <div className="mt-2 flex items-baseline justify-between gap-4">
              <h3 className="text-2xl font-bold text-white">{current.name}</h3>
              <span className="tabular-nums text-xl font-bold text-emerald-400">
                {formatINR(current.basePrice)}
              </span>
            </div>
            <p className="mt-2 text-sm text-zinc-300">{current.motivation}</p>
          </div>

          <button
            type="button"
            onClick={() => onBuildCurrent(current.id)}
            className="flex aspect-square w-full shrink-0 flex-col items-center justify-center rounded-2xl border border-emerald-400 bg-emerald-400/15 p-4 text-center text-emerald-300 hover:bg-emerald-400 hover:text-black transition sm:w-36"
          >
            <span className="font-mono text-[11px] uppercase tracking-wider">Build me</span>
            <span className="mt-1 text-2xl font-extrabold">{current.code}</span>
            <span className="mt-1 text-[11px] font-medium">Quote →</span>
          </button>
        </div>

        <div className="mt-5 flex gap-2">
          {VAULT_TEMPLATES.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => onChangeTemplate(t.id)}
              className={`h-2 flex-1 rounded-full transition ${
                t.id === current.id ? 'bg-emerald-400' : 'bg-zinc-800 hover:bg-zinc-700'
              }`}
              aria-label={`Select ${t.code}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
