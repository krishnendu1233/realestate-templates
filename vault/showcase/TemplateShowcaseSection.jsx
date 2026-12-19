import Link from 'next/link';
import { ArrowUpRight, Calculator } from 'lucide-react';
import { VAULT_TEMPLATES } from '@/data/vaultCatalog';
import { formatINR } from '@/pricing/quoteMath';
import { TemplateCardPreview } from './TemplateCardPreview';

export function TemplateShowcaseSection({ activeTemplateId, onSelectQuote }) {
  return (
    <section id="showcase" className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-emerald-400">
            01 · Website Types
          </p>
          <h2 className="mt-1 text-2xl font-semibold text-white sm:text-3xl">
            Direct demos & upfront base charges
          </h2>
        </div>
        <span className="font-mono text-xs text-zinc-400">+₹2,000 / extra page</span>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {VAULT_TEMPLATES.map((template) => {
          const isSelected = template.id === activeTemplateId;
          const isLive = template.status === 'live' && template.demoHref;

          return (
            <article
              key={template.id}
              className={`flex flex-col justify-between rounded-2xl border bg-[#0c0d0e] p-4 transition ${
                isSelected
                  ? 'border-emerald-400 shadow-[0_0_0_1px_rgba(52,211,153,0.35)]'
                  : 'border-emerald-400/25 hover:border-emerald-400/60'
              }`}
            >
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2 font-mono text-xs">
                    <span className="rounded bg-emerald-400/15 px-2 py-0.5 font-bold text-emerald-300">
                      {template.code}
                    </span>
                    <span className="text-zinc-400">{template.basePages} pages</span>
                  </div>
                  <span className="tabular-nums text-lg font-bold text-white">
                    {formatINR(template.basePrice)}
                  </span>
                </div>

                <TemplateCardPreview template={template} />

                <h3 className="mt-4 text-lg font-semibold text-white">{template.name}</h3>
                <p className="mt-1 text-xs leading-relaxed text-emerald-200/90">
                  {template.motivation}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                  {template.audienceImpact}
                </p>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-white/10 pt-4">
                {isLive ? (
                  <Link
                    href={template.demoHref}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-400 px-3 py-2.5 text-xs font-bold text-black hover:bg-emerald-300 transition"
                  >
                    <span>Direct Demo</span>
                    <ArrowUpRight size={14} />
                  </Link>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="inline-flex cursor-not-allowed items-center justify-center rounded-xl border border-white/10 bg-zinc-900 px-3 py-2.5 text-xs font-medium text-zinc-500"
                  >
                    Coming Soon
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => onSelectQuote(template.id)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-black px-3 py-2.5 text-xs font-semibold text-white hover:border-emerald-400/60 transition"
                >
                  <Calculator size={13} className="text-emerald-400" />
                  <span>Price Card</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
