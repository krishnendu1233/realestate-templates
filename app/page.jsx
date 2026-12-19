'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Menu,
  X,
  Plus,
  Minus,
  ArrowUpRight,
  MessageCircle,
  Lock,
  Check,
} from 'lucide-react';

const WHATSAPP_NUMBER = '916296845688'; // Replace with your WhatsApp number

const TEMPLATES = [
  {
    code: 'R1',
    name: 'Local Broker Site',
    tagline: 'Trust bio, local areas & WhatsApp leads',
    basePrice: 10000,
    basePages: 4,
    href: '/r1',
    status: 'live',
    features: [
      '4 Core Pages (Home, Listings, About, Contact)',
      'Floating WhatsApp Lead Button',
      'Mobile-First Fast Loading',
    ],
  },
  {
    code: 'R2',
    name: 'Project Launch',
    tagline: 'High-converting builder & plot landing page',
    basePrice: 14000,
    basePages: 3,
    href: null,
    status: 'soon',
    features: [
      'Floor Plan & Amenities Tabs',
      'Brochure Download CTA',
      'Site Visit Booking Form',
    ],
  },
  {
    code: 'R3',
    name: 'Property Portal',
    tagline: 'Searchable listings with budget & BHK filters',
    basePrice: 18000,
    basePages: 5,
    href: null,
    status: 'soon',
    features: [
      'Buy / Rent & BHK Filters',
      'Built-in EMI Calculator',
      'Individual Property Pages',
    ],
  },
  {
    code: '3D',
    name: '3D Virtual Showcase',
    tagline: 'Interactive 360° luxury property tour',
    basePrice: 22000,
    basePages: 4,
    href: null,
    status: 'soon',
    features: [
      '360° Room Walkthrough',
      'Luxury Dark UI',
      'Private Tour Scheduling',
    ],
  },
];

function MiniPreview({ code, isLive }) {
  const accent = isLive ? 'bg-emerald-400' : 'bg-zinc-600';
  const accentSoft = isLive
    ? 'bg-emerald-400/15 border-emerald-400/25'
    : 'bg-zinc-800/60 border-white/5';

  if (code === 'R1') {
    return (
      <div className="h-28 sm:h-32 w-full rounded-xl bg-[#0b0b0c] border border-white/[0.06] p-3 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className={`h-1.5 w-1.5 rounded-full ${accent}`} />
            <span className="h-1.5 w-10 rounded-full bg-zinc-700" />
          </div>
          <div className="flex gap-1">
            <span className="h-1 w-4 rounded-full bg-zinc-800" />
            <span className="h-1 w-4 rounded-full bg-zinc-800" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 mt-2">
          <div className="rounded-lg bg-zinc-900 border border-white/[0.05] p-1.5 space-y-1.5">
            <div className="h-8 rounded bg-zinc-800/80" />
            <div className="h-1.5 w-3/4 rounded-full bg-zinc-700" />
            <div className="h-1 w-1/2 rounded-full bg-zinc-800" />
          </div>
          <div className="rounded-lg bg-zinc-900 border border-white/[0.05] p-1.5 space-y-1.5">
            <div className="h-8 rounded bg-zinc-800/80" />
            <div className="h-1.5 w-2/3 rounded-full bg-zinc-700" />
            <div className={`h-1.5 w-1/2 rounded-full ${accent}/60`} />
          </div>
        </div>
      </div>
    );
  }

  if (code === 'R2') {
    return (
      <div className="h-28 sm:h-32 w-full rounded-xl bg-[#0b0b0c] border border-white/[0.06] p-3 flex flex-col justify-between overflow-hidden">
        <div className="flex justify-between items-center">
          <span className="h-1.5 w-12 rounded-full bg-zinc-700" />
          <span className="h-3 w-10 rounded-full bg-zinc-800 border border-white/5" />
        </div>
        <div
          className={`flex-1 my-2 rounded-lg border ${accentSoft} p-2 flex flex-col justify-end`}
        >
          <div className="h-2 w-3/4 rounded-full bg-zinc-600 mb-1" />
          <div className="h-1.5 w-1/2 rounded-full bg-zinc-800" />
        </div>
        <div className="flex gap-1.5">
          <span className="h-2 flex-1 rounded bg-zinc-800" />
          <span className="h-2 flex-1 rounded bg-zinc-900 border border-white/5" />
          <span className="h-2 flex-1 rounded bg-zinc-900 border border-white/5" />
        </div>
      </div>
    );
  }

  if (code === 'R3') {
    return (
      <div className="h-28 sm:h-32 w-full rounded-xl bg-[#0b0b0c] border border-white/[0.06] p-3 flex flex-col gap-2 overflow-hidden">
        <div className="flex gap-1.5">
          <div className="h-4 flex-1 rounded-md bg-zinc-900 border border-white/[0.06]" />
          <div className="h-4 w-8 rounded-md bg-zinc-800" />
        </div>
        <div className="space-y-1.5 flex-1">
          {[1, 2, 3].map((row) => (
            <div
              key={row}
              className="flex items-center gap-2 rounded-md bg-zinc-900/80 border border-white/[0.04] p-1.5"
            >
              <div className="h-4 w-6 rounded bg-zinc-800 shrink-0" />
              <div className="flex-1 space-y-1">
                <div className="h-1 w-3/4 rounded-full bg-zinc-700" />
                <div className="h-1 w-1/2 rounded-full bg-zinc-800" />
              </div>
              <div className="h-2 w-6 rounded-full bg-zinc-800" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="h-28 sm:h-32 w-full rounded-xl bg-[#0b0b0c] border border-white/[0.06] p-3 flex flex-col items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.06),transparent_65%)]" />
      <div className="relative h-14 w-14 rounded-2xl border border-dashed border-zinc-600 rotate-12 flex items-center justify-center">
        <div className="h-8 w-8 rounded-lg border border-zinc-500 -rotate-12 flex items-center justify-center text-[10px] font-mono text-zinc-300">
          360°
        </div>
      </div>
    </div>
  );
}

export default function VaultHome() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [extraPages, setExtraPages] = useState(0);

  const openCard = (template) => {
    setSelected(template);
    setExtraPages(0);
  };

  const extraCost = extraPages * 2000;
  const totalPrice = selected ? selected.basePrice + extraCost : 0;
  const formatINR = (num) => '₹' + num.toLocaleString('en-IN');

  const getWhatsAppUrl = () => {
    if (!selected) return '#';
    const msg =
      `Hi! I'm interested in the *${selected.code} - ${selected.name}* website.\n` +
      `• Base Package (${selected.basePages} pages): ${formatINR(selected.basePrice)}\n` +
      `• Extra Pages: ${extraPages} (${formatINR(extraCost)})\n` +
      `• *Estimated Total: ${formatINR(totalPrice)}*`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div className="min-h-screen bg-[#050505] text-zinc-100 selection:bg-emerald-400 selection:text-black">
      <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-[#050505]/85 backdrop-blur-md">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span className="font-semibold tracking-tight text-base text-white">
              KD<span className="text-zinc-400 font-normal">serves</span>
            </span>
          </Link>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2 rounded-lg text-zinc-300 hover:text-white hover:bg-white/5 transition"
            aria-label="Toggle Menu"
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-white/[0.08] bg-[#0a0a0b] px-4 sm:px-6 py-4 space-y-3 text-sm">
            <a
              href="#templates"
              onClick={() => setMenuOpen(false)}
              className="block text-zinc-300 hover:text-white transition"
            >
              Templates
            </a>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-emerald-400 font-medium"
            >
              Custom Quote on WhatsApp <ArrowUpRight size={14} />
            </a>
          </div>
        )}
      </header>

      <main id="templates" className="max-w-3xl mx-auto px-4 sm:px-6 pt-12 pb-24">
        <div className="mb-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-3">
            Real Estate Web Vault
          </p>
          <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-white">
            Sharp websites,
            <br />
            <span className="text-zinc-400">priced upfront.</span>
          </h1>
          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-zinc-400 border-t border-white/[0.08] pt-4">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />1 Live Demo Ready
            </span>
            <span className="text-zinc-700">/</span>
            <span>+₹2,000 per extra page</span>
            <span className="text-zinc-700">/</span>
            <span>Mobile-first Next.js</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-5">
          {TEMPLATES.map((item) => {
            const isLive = item.status === 'live';
            return (
              <button
                key={item.code}
                onClick={() => openCard(item)}
                className="group text-left rounded-2xl border border-white/[0.09] bg-[#0e0e10] p-3 sm:p-4 hover:border-white/25 transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-[11px] font-medium text-zinc-400">
                      {item.code} · {item.basePages}P
                    </span>
                    {isLive ? (
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] font-medium text-emerald-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        LIVE
                      </span>
                    ) : (
                      <span className="font-mono text-[10px] text-zinc-600">
                        SOON
                      </span>
                    )}
                  </div>

                  <MiniPreview code={item.code} isLive={isLive} />

                  <div className="mt-3.5">
                    <h2 className="text-sm sm:text-base font-medium text-white leading-snug">
                      {item.name}
                    </h2>
                    <p className="text-[11px] text-zinc-500 mt-0.5 line-clamp-1 hidden sm:block">
                      {item.tagline}
                    </p>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-white/[0.07] flex items-center justify-between">
                  <span className="text-base sm:text-lg font-semibold tabular-nums text-white">
                    ₹{item.basePrice / 1000}K
                  </span>
                  <span
                    className={`inline-flex items-center gap-0.5 text-[11px] font-medium transition ${
                      isLive
                        ? 'text-emerald-400 group-hover:translate-x-0.5'
                        : 'text-zinc-500 group-hover:text-zinc-300'
                    }`}
                  >
                    {isLive ? 'Preview' : 'Details'}
                    <ArrowUpRight size={13} />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </main>

      {selected && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full sm:max-w-md bg-[#0e0e10] border-t sm:border border-white/15 rounded-t-3xl sm:rounded-2xl p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between mb-5">
              <div>
                <div className="flex items-center gap-2 font-mono text-[11px]">
                  <span className="text-zinc-400">{selected.code}</span>
                  <span className="text-zinc-700">•</span>
                  {selected.status === 'live' ? (
                    <span className="text-emerald-400">LIVE DEMO</span>
                  ) : (
                    <span className="text-zinc-500 inline-flex items-center gap-1">
                      <Lock size={11} /> COMING SOON
                    </span>
                  )}
                </div>
                <h2 className="text-xl font-semibold text-white mt-1">
                  {selected.name}
                </h2>
                <p className="text-xs text-zinc-400 mt-0.5">{selected.tagline}</p>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition"
              >
                <X size={18} />
              </button>
            </div>

            <ul className="space-y-2 mb-5 text-xs text-zinc-300">
              {selected.features.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <Check size={14} className="text-emerald-400 shrink-0 mt-0.5" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            <div className="rounded-xl bg-[#050505] border border-white/[0.08] p-4 mb-5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm font-medium text-white">Add Extra Pages</p>
                  <p className="text-[11px] text-zinc-500">+₹2,000 per additional page</p>
                </div>
                <div className="flex items-center gap-2.5">
                  <button
                    onClick={() => setExtraPages((p) => Math.max(0, p - 1))}
                    className="h-8 w-8 rounded-lg border border-white/15 flex items-center justify-center text-zinc-300 hover:border-white/40 transition"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="w-5 text-center font-mono font-semibold text-sm tabular-nums">
                    {extraPages}
                  </span>
                  <button
                    onClick={() => setExtraPages((p) => p + 1)}
                    className="h-8 w-8 rounded-lg border border-emerald-400/40 bg-emerald-400/10 text-emerald-400 flex items-center justify-center hover:bg-emerald-400/20 transition"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>

              <div className="border-t border-white/[0.08] pt-3 space-y-1.5 text-xs">
                <div className="flex justify-between text-zinc-400">
                  <span>Base ({selected.basePages} pages)</span>
                  <span className="tabular-nums">{formatINR(selected.basePrice)}</span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>Extra ({extraPages} × ₹2,000)</span>
                  <span
                    className={`tabular-nums ${extraPages > 0 ? 'text-emerald-400' : ''}`}
                  >
                    +{formatINR(extraCost)}
                  </span>
                </div>
                <div className="flex justify-between text-base font-semibold text-white pt-2.5 border-t border-white/[0.08]">
                  <span>Estimated Total</span>
                  <span className="tabular-nums text-emerald-400">
                    {formatINR(totalPrice)}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {selected.status === 'live' ? (
                <Link
                  href={selected.href}
                  className="flex items-center justify-center gap-1.5 py-3 rounded-xl border border-white/15 text-white font-medium text-sm hover:bg-white/5 transition"
                >
                  Open Demo <ArrowUpRight size={15} />
                </Link>
              ) : (
                <button
                  disabled
                  className="flex items-center justify-center gap-1.5 py-3 rounded-xl border border-white/[0.07] text-zinc-600 font-medium text-sm cursor-not-allowed"
                >
                  Demo Soon
                </button>
              )}

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-1.5 py-3 rounded-xl bg-emerald-400 text-black font-semibold text-sm hover:bg-emerald-300 transition"
              >
                <MessageCircle size={15} /> Book on WA
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
