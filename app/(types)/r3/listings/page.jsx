"use client";

import { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

const MICRO_MARKETS = [
  {
    id: "transit-core",
    name: "Transit Core",
    priceBand: "₹75L – ₹1.4Cr",
    commute: "18–25 min to CBD · 6 min walk to metro",
    yieldNote: "~3.8–4.4% gross rental yield; fast tenant turnover",
    tradeOff: "Higher per-sq.-ft. cost; smaller floor plates",
    sampleUnits: [
      { title: "2BHK Corner Flat", meta: "1,080 sq. ft. · Ready", price: "₹88L" },
      { title: "3BHK High-Floor", meta: "1,460 sq. ft. · Lift", price: "₹1.32Cr" },
    ],
  },
  {
    id: "growth-corridor",
    name: "Growth Corridor",
    priceBand: "₹48L – ₹92L",
    commute: "30–40 min via expressway · arterial bus link",
    yieldNote: "~4.2–5.0% yield on furnished 2BHKs near offices",
    tradeOff: "Active infra work on side roads; car helps",
    sampleUnits: [
      { title: "2BHK Garden View", meta: "960 sq. ft. · Q3 Handover", price: "₹56L" },
      { title: "3BHK Duplex Unit", meta: "1,380 sq. ft. · Parking", price: "₹84L" },
    ],
  },
  {
    id: "quiet-plots",
    name: "Quiet Plots & Villas",
    priceBand: "₹1.1Cr – ₹2.6Cr",
    commute: "35–50 min to core · school belt nearby",
    yieldNote: "Appreciation-led; lower immediate rental yield",
    tradeOff: "Fewer resale comps; longer holding horizon",
    sampleUnits: [
      { title: "East-Facing Plot", meta: "2,400 sq. ft. · Gated", price: "₹1.25Cr" },
      { title: "4BHK Independent Villa", meta: "2,850 sq. ft. · Lawn", price: "₹2.40Cr" },
    ],
  },
];

function ListingsContent() {
  const searchParams = useSearchParams();
  const zoneFromUrl = searchParams.get("zone");

  const initialZoneId = useMemo(() => {
    const exists = MICRO_MARKETS.some((z) => z.id === zoneFromUrl);
    return exists ? zoneFromUrl : MICRO_MARKETS[0].id;
  }, [zoneFromUrl]);

  const [selectedZoneId, setSelectedZoneId] = useState(initialZoneId);

  const activeZone =
    MICRO_MARKETS.find((z) => z.id === selectedZoneId) || MICRO_MARKETS[0];

  return (
    <main className="min-h-screen bg-[#FAF8F5] text-[#201515]">
      <header className="sticky top-0 z-20 flex items-center justify-between border-b border-[#E5DFD7] bg-white px-5 py-3.5">
        <Link
          href="/r2"
          className="text-sm font-semibold text-[#201515] hover:text-[#FF4F00]"
        >
          ← Back to Get My Reality
        </Link>

        <Link
          href="/contact"
          className="rounded-md bg-[#FF4F00] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#E64600]"
        >
          Contact
        </Link>
      </header>

      <section className="mx-auto max-w-md px-6 py-10">
        <p className="text-xs font-medium tracking-[0.18em] text-[#6B625B] uppercase">
          Micro-market directory
        </p>
        <h1 className="mt-3 text-3xl font-medium tracking-[-0.03em] text-[#201515]">
          Listings by <span className="text-[#FF4F00]">neighborhood.</span>
        </h1>

        {/* Zone Switcher */}
        <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Zones">
          {MICRO_MARKETS.map((zone) => {
            const active = zone.id === activeZone.id;
            return (
              <button
                key={zone.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedZoneId(zone.id)}
                className={`rounded-[4px] border px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "border-[#201515] bg-[#201515] text-white"
                    : "border-[#201515]/30 bg-white text-[#201515] hover:border-[#201515]"
                }`}
              >
                {zone.name}
              </button>
            );
          })}
        </div>

        {/* Zone Dossier */}
        <div className="mt-5 rounded-[4px] border border-[#201515]/20 bg-white p-5">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="text-lg font-semibold text-[#201515]">
              {activeZone.name}
            </h2>
            <span className="text-sm font-semibold text-[#FF4F00]">
              {activeZone.priceBand}
            </span>
          </div>

          <dl className="mt-4 space-y-2.5 text-sm text-[#3A322E]">
            <div>
              <dt className="text-[11px] font-semibold tracking-wider text-[#6B625B] uppercase">
                Commute
              </dt>
              <dd>{activeZone.commute}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold tracking-wider text-[#6B625B] uppercase">
                Yield note
              </dt>
              <dd>{activeZone.yieldNote}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold tracking-wider text-[#6B625B] uppercase">
                Watch-out
              </dt>
              <dd>{activeZone.tradeOff}</dd>
            </div>
          </dl>
        </div>

        {/* Units in Selected Zone */}
        <div className="mt-6 space-y-3">
          {activeZone.sampleUnits.map((unit) => (
            <div
              key={unit.title}
              className="flex items-center justify-between rounded-[4px] border border-[#E5DFD7] bg-white px-4 py-3.5"
            >
              <div>
                <p className="text-sm font-semibold text-[#201515]">
                  {unit.title}
                </p>
                <p className="text-xs text-[#6B625B]">{unit.meta}</p>
              </div>
              <span className="text-sm font-semibold text-[#201515]">
                {unit.price}
              </span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default function R2ListingsPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#FAF8F5] px-6 py-12 text-sm text-[#6B625B]">
          Loading neighborhood listings…
        </main>
      }
    >
      <ListingsContent />
    </Suspense>
  );
}
