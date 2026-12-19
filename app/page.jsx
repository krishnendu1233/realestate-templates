"use client";

import PreviewBox from "@/components/PreviewBox";
import { HERO_COPY } from "@/data/webinfo";

export default function Page() {
  return (
    <main className="min-h-screen bg-[#050606] px-6 py-16 text-[#f4f4f5]">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.15fr] lg:items-center">
        <div>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            {HERO_COPY.title}
            <span className="box-decoration-clone bg-[#39ff14] px-2 py-0.5 text-[#050606]">
              {HERO_COPY.highlight}
            </span>{" "}
            
          </h1>

          <p className="mt-4 text-base text-zinc-400">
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
          orderHref="order"
        />
      </div>
    </main>
  );
}
