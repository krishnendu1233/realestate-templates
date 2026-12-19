'use client';

import { X, Plus, Minus, MessageCircle } from 'lucide-react';
import { EXTRA_SERVICES, LANGUAGE_OPTIONS, VAULT_TEMPLATES } from '@/data/vaultCatalog';
import {
  buildWhatsAppQuoteLink,
  calculateQuoteTotal,
  formatINR,
  getTemplateById,
} from '@/pricing/quoteMath';

export function QuoteDrawerModal({
  isOpen,
  onClose,
  activeTemplateId,
  onChangeTemplate,
  extraPages,
  onChangeExtraPages,
  selectedServices,
  selectedLanguages,
  onToggleService,
  onToggleLanguage,
}) {
  if (!isOpen) return null;

  const template = getTemplateById(VAULT_TEMPLATES, activeTemplateId);
  const breakdown = calculateQuoteTotal({
    basePrice: template.basePrice,
    extraPages,
    selectedServiceIds: selectedServices,
    selectedLanguageIds: selectedLanguages,
    servicesCatalog: EXTRA_SERVICES,
    languagesCatalog: LANGUAGE_OPTIONS,
  });
  const waHref = buildWhatsAppQuoteLink({ template, breakdown });

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full overflow-y-auto rounded-t-3xl border border-emerald-400/35 bg-[#0c0d0e] p-6 sm:max-w-lg sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between">
          <div>
            <p className="font-mono text-[11px] text-emerald-400">PRICE CARD</p>
            <h2 className="mt-1 text-xl font-bold text-white">
              {template.code} — {template.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-white/10 p-1.5 text-zinc-400 hover:text-white"
          >
            <X size={18} />
          </button>
        </div>

        <div className="mt-4 flex gap-2">
          {VAULT_TEMPLATES.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => onChangeTemplate(t.id)}
              className={`flex-1 rounded-lg border py-1.5 font-mono text-xs font-semibold transition ${
                t.id === template.id
                  ? 'border-emerald-400 bg-emerald-400/15 text-emerald-300'
                  : 'border-white/10 text-zinc-400 hover:border-white/25'
              }`}
            >
              {t.code}
            </button>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between rounded-xl border border-white/10 bg-black p-4">
          <div>
            <p className="text-sm font-medium text-white">Extra Pages</p>
            <p className="text-xs text-zinc-400">+₹2,000 per page</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onChangeExtraPages(Math.max(0, extraPages - 1))}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 text-white hover:border-emerald-400"
            >
              <Minus size={14} />
            </button>
            <span className="w-6 text-center font-mono text-sm font-bold text-white">
              {extraPages}
            </span>
            <button
              type="button"
              onClick={() => onChangeExtraPages(extraPages + 1)}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-400/50 bg-emerald-400/15 text-emerald-300 hover:bg-emerald-400/25"
            >
              <Plus size={14} />
            </button>
          </div>
        </div>

        <div className="mt-4 space-y-2">
          <p className="font-mono text-[11px] uppercase text-zinc-400">Add-Ons</p>
          <div className="flex flex-wrap gap-1.5">
            {LANGUAGE_OPTIONS.map((l) => {
              const active = selectedLanguages.includes(l.id);
              return (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => onToggleLanguage(l.id)}
                  className={`rounded-full border px-2.5 py-1 text-[11px] ${
                    active
                      ? 'border-emerald-400 bg-emerald-400 text-black font-semibold'
                      : 'border-white/10 text-zinc-400'
                  }`}
                >
                  {l.label} (+{formatINR(l.price)})
                </button>
              );
            })}
            {EXTRA_SERVICES.map((s) => {
              const active = selectedServices.includes(s.id);
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => onToggleService(s.id)}
                  className={`rounded-full border px-2.5 py-1 text-[11px] ${
                    active
                      ? 'border-emerald-400 bg-emerald-400 text-black font-semibold'
                      : 'border-white/10 text-zinc-400'
                  }`}
                >
                  {s.label} (+{formatINR(s.price)})
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-5 space-y-1.5 rounded-xl border border-white/10 bg-black p-4 text-xs">
          <div className="flex justify-between text-zinc-400">
            <span>Base ({template.basePages} pages)</span>
            <span className="tabular-nums">{formatINR(breakdown.basePrice)}</span>
          </div>
          <div className="flex justify-between text-zinc-400">
            <span>Extra Pages ({breakdown.extraPages})</span>
            <span className="tabular-nums text-emerald-300">+{formatINR(breakdown.pagesTotal)}</span>
          </div>
          <div className="flex justify-between text-zinc-400">
            <span>Languages & Services</span>
            <span className="tabular-nums text-emerald-300">+{formatINR(breakdown.addonsTotal)}</span>
          </div>
          <div className="flex justify-between border-t border-white/10 pt-2.5 text-base font-bold text-white">
            <span>Total Estimate</span>
            <span className="tabular-nums text-emerald-400">{formatINR(breakdown.total)}</span>
          </div>
        </div>

        <a
          href={waHref}
          target="_blank"
          rel="noreferrer"
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-400 py-3.5 text-sm font-bold text-black hover:bg-emerald-300 transition"
        >
          <MessageCircle size={17} />
          <span>Send Quote on WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
