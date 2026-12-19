"use client";

import { HERO_COPY } from "@/data/webinfo";

export default function Hero() {
  return (
    <section className="min-h-screen bg-[#050606] text-[#f4f4f5] py-24 px-6">
      <div className="mx-auto max-w-4xl">
        <h1 className="mt-4 text-4xl sm:text-6xl font-semibold tracking-tight">
          {HERO_COPY.title}
        </h1>

        <p className="mt-4 max-w-2xl text-base sm:text-lg text-zinc-400">
          {HERO_COPY.subtitle}
        </p>
      </div>
    </section>
  );
}
