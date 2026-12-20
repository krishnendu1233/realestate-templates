"use client";

import { useEffect, useState } from "react";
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
  intervalMs = 2000,
  selectedId,
  isLocked = false,
  onSelectType,
  onLockChange,
}) {
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (!selectedId) return;
    const found = items.findIndex((item) => item.id === selectedId);
    if (found !== -1 && found !== index) setIndex(found);
  }, [selectedId, items, index]);

  const current = items[index] || items[0];

  useEffect(() => {
    if (isLocked || hovered || items.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length);
    }, intervalMs);
    return () => clearInterval(timer);
  }, [isLocked, hovered, items.length, intervalMs]);

  useEffect(() => {
    if (current) onSelectType?.(current);
  }, [current, onSelectType]);

  const selectAt = (i) => {
    setIndex(i);
    onLockChange?.(true);
    onSelectType?.(items[i]);
  };

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="border border-zinc-900 bg-zinc-950/60 p-4 text-[#f4f4f5]"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-zinc-500">
            <span className="text-[#39ff14]">
              {index + 1}/{items.length}
            </span>
            <span>·</span>
            <span>
              {isLocked ? "Locked for order" : hovered ? "Paused" : "Auto 2s"}
            </span>
            {isLocked && (
              <button
                type="button"
                onClick={() => onLockChange?.(false)}
                className="ml-1 border border-zinc-800 px-1.5 py-0.5 text-[10px] text-zinc-300 hover:border-[#39ff14] hover:text-[#39ff14]"
              >
                Resume auto
              </button>
            )}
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

        <div className="flex items-center gap-1">
          {items.map((item, i) => (
            <button
              key={item.id}
              type="button"
              onClick={() => selectAt(i)}
              className={`h-6 px-2 text-[11px] transition ${
                i === index
                  ? "border border-[#39ff14] text-[#39ff14]"
                  : "border border-zinc-800 text-zinc-500 hover:text-zinc-300"
              }`}
            >
              {item.id.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
