'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Plus, Minus, ExternalLink, MessageCircle, Lock } from 'lucide-react';

const WHATSAPP_NUMBER = '919XXXXXXXXX'; // Replace with your number later

const TEMPLATES = [
  {
    code: 'R1',
    name: 'Local Broker Site',
    tagline: 'Trust bio, local areas & WhatsApp leads',
    basePrice: 10000,
    basePages: 4,
    href: '/realestate',
    status: 'live',
    accent: 'from-green-400 to-emerald-500',
    features: ['4 Core Pages Included', 'Floating WhatsApp Lead Button', 'Mobile-First Fast Loading'],
  },
  {
    code: 'R2',
    name: 'Project Launch',
    tagline: 'High-converting builder & plot landing page',
    basePrice: 14000,
    basePages: 3,
    href: null,
    status: 'soon',
    accent: 'from-cyan-400 to-blue-500',
    features: ['Floor Plan & Amenities Tabs', 'Brochure Download CTA', 'Site Visit Booking Form'],
  },
  {
    code: 'R3',
    name: 'Property Portal',
    tagline: 'Searchable listings with budget & BHK filters',
    basePrice: 18000,
    basePages: 5,
    href: null,
    status: 'soon',
    accent: 'from-blue-400 to-indigo-500',
    features: ['Buy / Rent & BHK Filters', 'Built-in EMI Calculator', 'Individual Property Pages'],
  },
  {
    code: '3D',
    name: '3D Virtual Showcase',
    tagline: 'Interactive 360° luxury property tour',
    basePrice: 22000,
    basePages: 4,
    href: null,
    status: 'soon',
    accent: 'from-emerald-400 to-cyan-400',
    features: ['360° Room Walkthrough', 'Luxury Dark UI', 'Private Tour Scheduling'],
  },
];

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
    const msg = `Hi! I'm interested in the *${selected.code} - ${selected.name}* website.\n` +
      `• Base Price (${selected.basePages} pages): ${formatINR(selected.basePrice)}\n` +
      `• Extra Pages: ${extraPages} (${formatINR(extraCost)})\n` +
      `• *Estimated Total: ${formatINR(totalPrice)}*`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-green-400 selection:text-black">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-black/80 backdrop-blur-md">
        <div className="max-w-3xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-green-400 shadow-[0_0_10px_#4ade80]" />
            <span className="font-bold tracking-wider text-lg">
              KD<span className="text-cyan-400">SERVES</span>
            </span>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2 rounded-lg border border-white/15 hover:border-cyan-400/60 transition"
            aria-label="Toggle Menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Dropdown Menu */}
        {menuOpen && (
          <div className="border-t border-white/10 bg-zinc-950 px-4 py-4 space-y-3 text-sm">
            <a href="#templates" onClick={() => setMenuOpen(false)} className="block text-zinc-300 hover:text-green-400">
              Website Demos
            </a>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noreferrer"
              className="block text-cyan-400 font-medium"
            >
              Custom Quote on WhatsApp →
            </a>
          </div>
        )}
      </header>

      {/* Hero */}
      <main id="templates" className="max-w-3xl mx-auto px-4 pt-10 pb-20">
        <div className="mb-8">
          <span className="inline-block text-[11px] font-semibold uppercase tracking-widest px-3 py-1 rounded-full border border-green-400/40 text-green-400 bg-green-400/10 mb-3">
            Real Estate Web Vault
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
            Pick a Website.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-cyan-400">
              Launch Fast.
            </span>
          </h1>
          <p className="text-zinc-400 text-sm mt-2">
            Tap any card to preview the demo and calculate your exact price. Extra pages are ₹2,000 each.
          </p>
        </div>

        {/* 2-Column Card Grid */}
        <div className="grid grid-cols-2 gap-3 sm:gap-5">
          {TEMPLATES.map((item) => (
            <button
              key={item.code}
              onClick={() => openCard(item)}
              className="group text-left relative rounded-2xl border border-white/15 bg-zinc-950 p-3.5 sm:p-5 hover:border-cyan-400/70 transition-all duration-200 hover:-translate-y-0.5 flex flex-col justify-between"
            >
              {/* Top Row: Code & Status */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm sm:text-base font-extrabold tracking-wide text-white">
                    {item.code}
                  </span>
                  {item.status === 'live' ? (
                    <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full bg-green-400/15 text-green-400 border border-green-400/30">
                      Live
                    </span>
                  ) : (
                    <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full bg-white/10 text-zinc-400 border border-white/10">
                      Soon
                    </span>
                  )}
                </div>

                {/* Preview Box */}
                <div className={`h-20 sm:h-28 rounded-xl bg-gradient-to-br ${item.accent} p-[1px] mb-3`}>
                  <div className="h-full w-full rounded-[11px] bg-black/90 flex flex-col items-center justify-center px-2 text-center">
                    <span className="text-xs sm:text-sm font-semibold text-white">
                      {item.name}
                    </span>
                    <span className="text-[10px] text-zinc-400 mt-1 line-clamp-2 hidden sm:block">
                      {item.tagline}
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom Row: Tap to see & Price */}
              <div className="pt-2 border-t border-white/10 flex items-end justify-between">
                <div>
                  <p className="text-[11px] text-cyan-400 group-hover:text-green-400 transition font-medium">
                    Tap to see →
                  </p>
                  <p className="text-lg sm:text-xl font-bold text-white mt-0.5">
                    ₹{item.basePrice / 1000}K
                  </p>
                </div>
                <span className="text-[10px] text-zinc-500">Base</span>
              </div>
            </button>
          ))}
        </div>
      </main>

      {/* Interactive Price & Checkout Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="w-full sm:max-w-md bg-zinc-950 border-t sm:border border-cyan-400/40 rounded-t-3xl sm:rounded-2xl p-6 shadow-[0_0_40px_rgba(34,211,238,0.15)]">
            {/* Modal Header */}
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold px-2 py-0.5 rounded bg-cyan-400/15 text-cyan-400 border border-cyan-400/30">
                    {selected.code}
                  </span>
                  {selected.status === 'soon' && (
                    <span className="text-xs text-zinc-400 flex items-center gap-1">
                      <Lock size={12} /> Coming Soon
                    </span>
                  )}
                </div>
                <h2 className="text-xl font-bold mt-1.5">{selected.name}</h2>
                <p className="text-xs text-zinc-400 mt-0.5">{selected.tagline}</p>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-zinc-400 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            {/* Included Features */}
            <ul className="space-y-1.5 mb-5 text-xs text-zinc-300">
              {selected.features.map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
                  {f}
                </li>
              ))}
            </ul>

            {/* Extra Pages Adder (+₹2K per page) */}
            <div className="rounded-xl bg-black border border-white/15 p-4 mb-4">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="text-sm font-semibold">Add Extra Pages</p>
                  <p className="text-[11px] text-zinc-400">+₹2,000 per additional page</p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setExtraPages((p) => Math.max(0, p - 1))}
                    className="h-8 w-8 rounded-lg border border-white/20 flex items-center justify-center hover:border-cyan-400 transition"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="w-5 text-center font-bold text-sm">{extraPages}</span>
                  <button
                    onClick={() => setExtraPages((p) => p + 1)}
                    className="h-8 w-8 rounded-lg border border-green-400/50 bg-green-400/10 text-green-400 flex items-center justify-center hover:bg-green-400/20 transition"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="border-t border-white/10 pt-3 space-y-1.5 text-xs">
                <div className="flex justify-between text-zinc-400">
                  <span>Base Package ({selected.basePages} pages)</span>
                  <span>{formatINR(selected.basePrice)}</span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>Extra Pages ({extraPages} × ₹2,000)</span>
                  <span className={extraPages > 0 ? 'text-green-400' : ''}>
                    +{formatINR(extraCost)}
                  </span>
                </div>
                <div className="flex justify-between text-base font-bold text-white pt-2 border-t border-white/10">
                  <span>Total Estimate</span>
                  <span className="text-green-400">{formatINR(totalPrice)}</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-3">
              {selected.status === 'live' ? (
                <Link
                  href={selected.href}
                  className="flex items-center justify-center gap-1.5 py-3 rounded-xl border border-cyan-400/60 text-cyan-400 font-semibold text-sm hover:bg-cyan-400/10 transition"
                >
                  Live Demo <ExternalLink size={15} />
                </Link>
              ) : (
                <button
                  disabled
                  className="flex items-center justify-center gap-1.5 py-3 rounded-xl border border-white/10 text-zinc-500 font-semibold text-sm cursor-not-allowed"
                >
                  Demo Soon
                </button>
              )}

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-1.5 py-3 rounded-xl bg-green-400 text-black font-bold text-sm hover:bg-green-300 transition shadow-[0_0_20px_rgba(74,222,128,0.3)]"
              >
                <MessageCircle size={16} /> Book Now
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
