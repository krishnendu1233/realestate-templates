"use client";

import Link from "next/link";

export const WEBSITE_TYPES = [
  {
    id: "r1",
    title: "R1 — Broker Listing Page",
    summary: "Show your properties in one link—get serious calls instead of endless forwards.",
    type: "Listing Page",
    page: "5 Pages",
    price: "₹10,000",
    basePrice: 10000,
    demoHref: "/r1",
    demoReady: true,
  },
  {
    id: "r2",
    title: "R2 — Project Launch Page",
    summary: "Present floor plans, pricing, and RERA info—cut repetitive brochure replies.",
    type: "Launch Page",
    page: "4 Pages",
    price: "₹12,000",
    basePrice: 12000,
    demoHref: "/r2",
    demoReady: false,
  },
  {
    id: "r3",
    title: "R3 — Plot & Land Desk",
    summary: "Map out layouts and availability cleanly—filter serious land buyers faster.",
    type: "Land Desk",
    page: "5 Pages",
    price: "₹14,000",
    basePrice: 14000,
    demoHref: "/r3",
    demoReady: false,
  },
  {
    id: "r4",
    title: "R4 — NRI Mandate Hub",
    summary: "Share verified inventory and call slots—build trust across time zones.",
    type: "Mandate Hub",
    page: "6 Pages",
    price: "₹18,000",
    basePrice: 18000,
    demoHref: "/r4",
    demoReady: false,
  },
];

export default function RotatingSpecBox({
  items = WEBSITE_TYPES,
  activeIndex = 0,
  onChangeIndex,
}) {
  const safeIndex =
    items.length > 0 ? ((activeIndex % items.length) + items.length) % items.length : 0;
  const current = items[safeIndex] || items[0];

  const goPrev = () => {
    const next = (safeIndex - 1 + items.length) % items.length;
    onChangeIndex?.(next);
  };

  const goNext = () => {
    const next = (safeIndex + 1) % items.length;
    onChangeIndex?.(next);
  };

  return (
    <div className="border border-zinc-900 bg-zinc-950/60 p-4 text-[#f4f4f5]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-zinc-500">
            <span className="text-[#39ff14]">
              {safeIndex + 1}/{items.length}
            </span>
            <span>·</span>
            <span>Manual</span>
          </div>
          <h2 className="mt-1 text-base font-semibold tracking-tight">
            {current.title}
          </h2>
          <p className="mt-1 text-sm text-zinc-400">{current.summary}</p>
        </div>

        {current.demoReady ? (
          <Link
            href={current.demoHref}
            className="shrink-0 text-xs font-medium text-[#39ff14] underline-offset-4 hover:underline"
          >
            Preview →
          </Link>
        ) : (
          <span
            aria-disabled="true"
            className="shrink-0 cursor-not-allowed border border-zinc-800 px-2 py-1 text-[11px] text-zinc-500"
          >
            Demo soon
          </span>
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-900 pt-3 text-xs text-zinc-400">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span>{current.type}</span>
          <span aria-hidden="true">·</span>
          <span>{current.page}</span>
          <span aria-hidden="true">·</span>
          <span className="font-semibold text-[#f4f4f5]">{current.price}</span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous website type"
            className="h-7 w-8 border border-zinc-800 text-xs font-semibold text-[#f4f4f5] transition hover:border-[#39ff14] hover:text-[#39ff14]"
          >
            &lt;
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next website type"
            className="h-7 w-8 border border-zinc-800 text-xs font-semibold text-[#f4f4f5] transition hover:border-[#39ff14] hover:text-[#39ff14]"
          >
            &gt;
          </button>
        </div>
      </div>
    </div>
  );
}
