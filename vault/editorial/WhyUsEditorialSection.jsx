import { ArrowUpRight } from 'lucide-react';
import { EDITORIAL_BLOCKS } from '@/data/vaultCatalog';

export function WhyUsEditorialSection({ onOpenQuote }) {
  return (
    <section className="mx-auto max-w-5xl px-4 pt-6 pb-20 sm:px-6">
      <div className="rounded-2xl border border-white/10 bg-[#0c0d0e] p-6 sm:p-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-emerald-400">
          04 · Authority & FAQ
        </p>
        <h2 className="mt-2 text-2xl font-semibold text-white">{EDITORIAL_BLOCKS.heading}</h2>

        <div className="mt-4 space-y-3 text-sm leading-relaxed text-zinc-300">
          {EDITORIAL_BLOCKS.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 border-t border-white/10 pt-6 sm:grid-cols-2">
          {EDITORIAL_BLOCKS.faq.map((item) => (
            <div key={item.q} className="rounded-xl border border-white/10 bg-black p-4">
              <h3 className="text-sm font-semibold text-white">{item.q}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{item.a}</p>
            </div>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
          <span className="font-mono text-xs text-zinc-400">
            KDserves · Base + ₹2,000/page + optional add-ons
          </span>
          <button
            type="button"
            onClick={onOpenQuote}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-5 py-3 text-sm font-bold text-black hover:bg-emerald-300 transition"
          >
            <span>{EDITORIAL_BLOCKS.closingCta}</span>
            <ArrowUpRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
