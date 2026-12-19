"use client";

import PreviewBox from "@/components/PreviewBox";
import { HERO_COPY } from "@/data/webinfo";

export default function Page() {
  return (
    <main className="min-h-screen bg-[#050606] px-6 py-16 text-[#f4f4f5]">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.15fr] lg:items-center">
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
                  d="M2 10.5C58 4.5 148 3.5 218 8.5"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <path
                  d="M12 12.5C82 8.5 156 8 208 11"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  opacity="0.65"
                />
              </svg>
            </span>
          </h1>

          <p className="mt-5 text-base leading-relaxed text-zinc-400">
            {HERO_COPY.subtitle}
          </p>
        </div>

        <PreviewBox
          title="R1 — Agent & Listing Vault"
          summary="Built for property showcases, inquiry capture, and fast 7-day launch."
          imageUrl="/previews/r1.png"
          imageAlt="R1 real estate template preview"
          type="Real Estate"
          page="5 Pages"
          price="₹10,000"
          demoHref="/r1"
          orderHref="/order"
        />
      </div>
    </main>
  );
}
