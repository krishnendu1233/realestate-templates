"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { BRAND_INFO, DEMO_ITEMS, NAV_ITEMS } from "@/data/webinfo";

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
        className="fixed inset-0 bg-slate-950/40"
      />

      <aside
        id="side-hamburger-drawer"
        className="relative z-50 flex h-full w-72 max-w-[85vw] flex-col bg-white p-5 shadow-xl"
      >
        <div className="mb-6 flex items-center justify-between border-b border-slate-200 pb-4">
          <span className="text-base font-bold italic">
            {BRAND_INFO.mark} {BRAND_INFO.name}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="rounded px-2 py-1 text-sm font-medium text-slate-600 hover:bg-slate-100"
          >
            ✕
          </button>
        </div>

        <nav className="flex flex-col gap-2" aria-label="Side navigation">
          {NAV_ITEMS.map((item) => {
            if (item.hasSubmenu) {
              return (
                <div key={item.id} className="rounded-lg border border-slate-200">
                  <button
                    type="button"
                    onClick={() => setDemosExpanded((prev) => !prev)}
                    aria-expanded={demosExpanded}
                    className="flex w-full items-center justify-between px-3.5 py-2.5 text-left text-sm font-medium text-slate-900 hover:bg-slate-50"
                  >
                    <span>{item.label}</span>
                    <span className="text-xs text-slate-500">
                      {demosExpanded ? "−" : "+"}
                    </span>
                  </button>

                  {demosExpanded && (
                    <ul className="flex flex-col gap-1 border-t border-slate-200 bg-slate-50 p-2">
                      {demoItems.map((demo) => (
                        <li key={demo.id}>
                          <Link
                            href={demo.href}
                            onClick={onClose}
                            className="block rounded px-3 py-1.5 text-sm text-slate-700 hover:bg-white hover:text-slate-950"
                          >
                            {demo.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={onClose}
                className="rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm font-medium text-slate-900 hover:bg-slate-50"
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
