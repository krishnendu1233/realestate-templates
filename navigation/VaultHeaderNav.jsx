'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { VAULT_CONTACT } from '@/data/vaultCatalog';

export function VaultHeaderNav({ onOpenQuote }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-emerald-400/20 bg-black/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.75)]" />
          <span className="text-base font-semibold tracking-tight text-white">
            {VAULT_CONTACT.brandPrefix}
            <span className="font-normal text-zinc-400">{VAULT_CONTACT.brandSuffix}</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 text-xs text-zinc-300 sm:flex">
          <a href="#showcase" className="hover:text-emerald-300 transition">Cards</a>
          <a href="#carousel" className="hover:text-emerald-300 transition">1.5s Deck</a>
          <a href="#addons" className="hover:text-emerald-300 transition">Add-Ons</a>
          <button
            type="button"
            onClick={onOpenQuote}
            className="rounded-lg border border-emerald-400/40 bg-emerald-400/10 px-3 py-1.5 font-medium text-emerald-300 hover:bg-emerald-400/20 transition"
          >
            Price Card
          </button>
        </nav>

        <button
          type="button"
          aria-label="Toggle vault navigation"
          onClick={() => setOpen((prev) => !prev)}
          className="rounded-lg border border-white/15 p-2 text-zinc-200 hover:border-emerald-400/50 sm:hidden"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[#09090b] px-4 py-4 text-sm sm:hidden">
          <div className="flex flex-col gap-3">
            <a href="#showcase" onClick={() => setOpen(false)} className="text-zinc-200">Cards</a>
            <a href="#carousel" onClick={() => setOpen(false)} className="text-zinc-200">1.5s Deck</a>
            <a href="#addons" onClick={() => setOpen(false)} className="text-zinc-200">Add-Ons</a>
            <button
              type="button"
              onClick={() => { setOpen(false); onOpenQuote(); }}
              className="inline-flex items-center justify-between rounded-xl bg-emerald-400 px-4 py-2.5 font-semibold text-black"
            >
              <span>Price Card</span>
              <ArrowUpRight size={16} />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
