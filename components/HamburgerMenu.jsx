"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { BRAND_INFO, DEMO_ITEMS, NAV_ITEMS } from "@/data/webinfo";

const resolveNavHref = (item) => {
  const isR1 =
    item?.id === "r1" ||
    item?.slug === "r1" ||
    item?.label?.trim().toLowerCase() === "r1";

  return isR1 ? "/r1" : item.href;
};

export default function HamburgerMenu({ isOpen, onClose, demoItems = DEMO_ITEMS }) {
  const [demosExpanded, setDemosExpanded] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-40 flex justify-end" role="dialog" aria-modal="true">
      <button
        type="button"
        aria-label="Close menu backdrop"
        onClick={onClose}
        className="fixed inset-0 bg-black/75 backdrop-blur-sm"
      />

      <aside
        id="side-hamburger-drawer"
        className="relative z-50 flex h-full w-72 max-w-[85vw] flex-col border-l border-zinc-800 bg-[#050606] p-5 text-[#f4f4f5] shadow-xl"
      >
        <div className="mb-6 flex items-center justify-between border-b border-zinc-800 pb-4">
          <span className="text-base font-bold not-italic tracking-tight">
            {BRAND_INFO.mark} {BRAND_INFO.name}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="border border-zinc-700 px-2 py-1 text-sm font-medium text-[#f4f4f5] transition hover:border-[#39ff14] hover:text-[#39ff14]"
          >
            ✕
          </button>
        </div>

        <nav className="flex flex-col gap-2" aria-label="Side navigation">
          {NAV_ITEMS.map((item) => {
            const href = resolveNavHref(item);

            if (item.hasSubmenu) {
              return (
                <div key={item.id} className="border border-zinc-800 bg-zinc-950">
                  <button
                    type="button"
                    onClick={() => setDemosExpanded((prev) => !prev)}
                    aria-expanded={demosExpanded}
                    className="flex w-full items-center justify-between px-3.5 py-2.5 text-left text-sm font-medium text-[#f4f4f5] transition hover:text-[#39ff14]"
                  >
                    <span>{item.label}</span>
                    <span className="text-xs text-[#39ff14]">
                      {demosExpanded ? "−" : "+"}
                    </span>
                  </button>

                  {demosExpanded && (
                    <ul className="flex flex-col gap-1 border-t border-zinc-800 bg-[#050606] p-2">
                      {demoItems.map((demo) => {
                        const demoHref = resolveNavHref(demo);

                        return (
                          <li key={demo.id}>
                            <Link
                              href={demoHref}
                              onClick={onClose}
                              className="block px-3 py-1.5 text-sm text-zinc-300 transition hover:bg-zinc-900 hover:text-[#39ff14]"
                            >
                              {demo.label}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.id}
                href={href}
                onClick={onClose}
                className="border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm font-medium text-[#f4f4f5] transition hover:border-[#39ff14] hover:text-[#39ff14]"
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>
    </div>
  );
}
