"use client";

import { useState } from "react";
import RotatingSpecBox, { WEBSITE_TYPES } from "@/components/RotatingSpecBox";
import OrderCtaModal from "@/components/OrderCtaModal";
import BottomProofStrip from "@/components/BottomProofStrip";
import SiteFooter from "@/components/SiteFooter";
import { HERO_COPY } from "@/data/webinfo";

export default function Page() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeType = WEBSITE_TYPES[activeIndex] || WEBSITE_TYPES[0];

  return (
    <main className="min-h-screen bg-[#050606] px-6 py-16 text-[#f4f4f5]">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:items-center">
          <div>
            <h1 className="text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl">
              {HERO_COPY.title}{" "}
              <span className="relative inline-block">
                <span className="relative z-10">{HERO_COPY.highlight}</span>
                <svg
                  viewBox="0 0 220 14"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-1.5 left-0 h-3 w-full text-[#39ff14]"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M2 10.5C44 5.5 112 9.5 162 6.5C186 5.2 204 7.5 218 9"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="mt-5 text-base leading-relaxed text-zinc-400">
              {HERO_COPY.subtitle}
            </p>
          </div>

          <div className="space-y-3">
            <RotatingSpecBox
              items={WEBSITE_TYPES}
              activeIndex={activeIndex}
              onChangeIndex={setActiveIndex}
            />
            <OrderCtaModal
              label={`Order ${activeType.id.toUpperCase()}`}
              packageName={activeType.title}
              basePrice={activeType.basePrice}
              packages={WEBSITE_TYPES}
              selectedPackageId={activeType.id}
              onSelectPackage={(pkg) => {
                const idx = WEBSITE_TYPES.findIndex((item) => item.id === pkg.id);
                if (idx !== -1) setActiveIndex(idx);
              }}
              whatsappNumber="916296845688"
              className="w-full sm:w-auto"
            />
          </div>
        </div>

        <BottomProofStrip whatsappNumber="916296845688" />
        <SiteFooter whatsappNumber="916296845688" />
      </div>
    </main>
  );
}
