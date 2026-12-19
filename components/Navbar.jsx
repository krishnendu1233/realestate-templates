"use client";

import Link from "next/link";
import { BRAND_INFO } from "@/data/webinfo";

export default function Navbar({ isMenuOpen, onToggleMenu }) {
  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur">
      <Link
        href="/"
        className="flex items-center gap-2.5 text-slate-900 no-underline"
        aria-label={`${BRAND_INFO.mark} ${BRAND_INFO.name} home`}
      >
        {BRAND_INFO.logoUrl ? (
          <img
            src={BRAND_INFO.logoUrl}
            alt={BRAND_INFO.logoAlt}
            className="h-8 w-8 rounded object-contain"
          />
        ) : (
          <span className="inline-flex h-8 min-w-8 items-center justify-center rounded border-2 border-slate-900 px-1.5 text-sm font-extrabold italic tracking-tight">
            {BRAND_INFO.mark}
          </span>
        )}
        <span className="text-lg font-semibold tracking-tight">
          {BRAND_INFO.name}
        </span>
      </Link>

      <button
        type="button"
        onClick={onToggleMenu}
        aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isMenuOpen}
        aria-controls="side-hamburger-drawer"
        className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-300 text-slate-900 transition hover:bg-slate-100"
      >
        <span className="flex flex-col gap-1.5" aria-hidden="true">
          <span className="block h-0.5 w-5 bg-current" />
          <span className="block h-0.5 w-5 bg-current" />
          <span className="block h-0.5 w-5 bg-current" />
        </span>
      </button>
    </header>
  );
}
