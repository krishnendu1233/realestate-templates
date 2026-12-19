import { ArrowUpRight, SlidersHorizontal } from 'lucide-react';
import { VAULT_HERO_COPY } from '@/data/vaultCatalog';

export function VaultHeroSection({ onOpenQuote }) {
  return (
    <section className="mx-auto max-w-5xl px-4 pt-10 pb-8 sm:px-6 sm:pt-14">
      <p className="font-mono text-[11px] tracking-[0.22em] text-emerald-400">
        {VAULT_HERO_COPY.eyebrow}
      </p>

      <h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-6xl">
        {VAULT_HERO_COPY.shockWords[0]}{' '}
        <span className="text-zinc-400">{VAULT_HERO_COPY.shockWords[1]}</span>
      </h1>

      <div className="mt-5 max-w-2xl space-y-2 text-sm leading-relaxed text-zinc-300 sm:text-base">
        {VAULT_HERO_COPY.lines.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-3">
        <a
          href="#showcase"
          className="inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-5 py-3 text-sm font-semibold text-black hover:bg-emerald-300 transition"
        >
          {VAULT_HERO_COPY.primaryCta}
          <ArrowUpRight size={16} />
        </a>
        <button
          type="button"
          onClick={onOpenQuote}
          className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-zinc-950 px-5 py-3 text-sm font-medium text-white hover:border-emerald-400/50 transition"
        >
          <SlidersHorizontal size={15} className="text-emerald-400" />
          {VAULT_HERO_COPY.secondaryCta}
        </button>
      </div>
    </section>
  );
}
  
