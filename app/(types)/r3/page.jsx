"use client";

import Link from "next/link";

export default function R2RealEstatePage() {
  return (
    <main className="min-h-screen bg-[#FAF8F5] text-[#201515]">
      {/* Sticky Mobile Header */}
      <header className="sticky top-0 z-20 flex items-center justify-between border-b border-[#E5DFD7] bg-white px-5 py-3.5">
        <Link
          href="/"
          className="inline-flex items-baseline text-2xl font-extrabold tracking-tight text-[#201515]"
          aria-label="Get My Reality home"
        >
          <span className="mr-0.5 inline-block h-[3px] w-3.5 translate-y-[-3px] bg-[#FF4F00]" />
          <span>get my reality</span>
        </Link>

        <div className="flex items-center gap-3">
          <Link
            href="/listings"
            className="rounded-md bg-[#FF4F00] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#E64600]"
          >
            See listings
          </Link>

          <button
            type="button"
            aria-label="Open menu"
            className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 rounded-md text-[#201515] hover:bg-[#F3EFEA]"
          >
            <span className="h-0.5 w-5 bg-current" />
            <span className="h-0.5 w-5 bg-current" />
            <span className="h-0.5 w-5 bg-current" />
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="mx-auto max-w-md px-6 pt-12 pb-10">
        <p className="text-xs font-medium tracking-[0.18em] text-[#6B625B] uppercase">
          Curated property discovery
        </p>

        <h1 className="mt-5 text-[42px] leading-[1.06] font-medium tracking-[-0.03em] text-[#201515]">
          Find homes that fit your life.{" "}
          <span className="text-[#FF4F00]">Tour with Get My Reality.</span>
        </h1>

        <hr className="my-7 border-0 border-t border-[#3A322E]/60" />

        <p className="text-[19px] leading-[1.55] font-normal text-[#3A322E]">
          Explore verified apartments, plots, and family residences across
          prime neighborhoods. Compare pricing, request walkthroughs, and talk
          directly with local advisors—without chasing scattered portals.
        </p>

        {/* Action Stack */}
        <div className="mt-9 flex flex-col gap-3.5">
          <Link
            href="/contact"
            className="flex h-12 w-full items-center justify-center rounded-[4px] bg-[#FF4F00] px-5 text-[15px] font-semibold text-white transition hover:bg-[#E64600]"
          >
            Contact
          </Link>

          <Link
            href={`/r2/listings?zone=${zone.id}`}
            className="flex h-12 w-full items-center justify-center gap-2.5 rounded-[4px] border border-[#201515] bg-white px-5 text-[15px] font-semibold text-[#201515] transition hover:bg-[#F7F4F0]"
          >
            <BuildingIcon />
            <span>See listings</span>
          </Link>
        </div>

        {/* Footer Strip Preview */}
        <div className="mt-12 pt-2 text-center">
          <p className="text-xs font-medium tracking-[0.16em] text-[#6B625B] uppercase">
            Featured property categories:
          </p>
        </div>
      </section>
    </main>
  );
}

function BuildingIcon() {
  return (
    <svg
      className="h-5 w-5 text-[#201515]"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <path d="M4 20h16" strokeLinecap="round" />
      <path d="M6 20V6a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v14" />
      <path d="M14 11h3a1 1 0 0 1 1 1v8" />
      <path d="M9 9h2M9 13h2M9 17h2" strokeLinecap="round" />
    </svg>
  );
}
