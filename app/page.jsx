"use client";

import { useState } from "react";

const BRAND_NAME = "KD Series";

const MENU_ITEMS = [
  { label: "Overview", href: "#preview" },
  { label: "Type / Page", href: "#switcher" },
  { label: "Message", href: "#contact" },
];

const HERO_LINES = [
  "No site, tiny brand.",
  "Hardcoded and kept intentionally light.",
  "Built for one clear next step.",
];

const MODES = {
  type: {
    badge: "Preview",
    title: "Type View",
    lines: [
      "Direct copy with zero bloat.",
      "Short rhythm, clear intent.",
      "Tap to open the message card.",
    ],
    message:
      "Hey KD Series — I saw the Type preview and want to build something like this.",
  },
  page: {
    badge: "Preview",
    title: "Page View",
    lines: [
      "Single-screen layout structure.",
      "Three-button menu, one main CTA.",
      "Ready to wire to your inbox or chat.",
    ],
    message:
      "Hey KD Series — I saw the Page preview and want to build something like this.",
  },
};

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mode, setMode] = useState("type"); // "type" | "page"
  const [cardOpen, setCardOpen] = useState(false);
  const [customNote, setCustomNote] = useState("");
  const [sent, setSent] = useState(false);

  const active = MODES[mode];

  function handleOpenCard() {
    setSent(false);
    setCustomNote(active.message);
    setCardOpen(true);
  }

  function handleSendMessage(e) {
    e.preventDefault();
    setSent(true);

    // Optional: swap this for your real destination
    // const url = `https://wa.me/91XXXXXXXXXX?text=${encodeURIComponent(customNote)}`;
    // window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100 flex justify-center px-4 py-8">
      <div className="w-full max-w-xl flex flex-col justify-between gap-8">
        {/* Top bar */}
        <header className="relative flex items-center justify-between border-b border-neutral-800 pb-4">
          <div className="flex items-center gap-3">
            <span className="text-xs uppercase tracking-widest text-neutral-400">
              Hardcoded
            </span>
            <h1 className="text-lg font-semibold tracking-tight">{BRAND_NAME}</h1>
          </div>

          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="h-10 w-10 rounded-lg border border-neutral-700 flex items-center justify-center text-lg hover:bg-neutral-900 transition"
          >
            ≡
          </button>

          {menuOpen && (
            <nav
              aria-label="Primary"
              className="absolute right-0 top-14 z-20 w-48 rounded-xl border border-neutral-700 bg-neutral-900 p-2 shadow-xl flex flex-col gap-1.5"
            >
              {MENU_ITEMS.slice(0, 3).map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => {
                    setMenuOpen(false);
                    if (item.href === "#contact") {
                      e.preventDefault();
                      handleOpenCard();
                    }
                  }}
                  className="w-full rounded-lg px-3 py-2 text-left text-sm text-neutral-200 hover:bg-neutral-800 transition"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          )}
        </header>

        {/* 3-line statement */}
        <section className="space-y-2">
          {HERO_LINES.map((line, idx) => (
            <p
              key={line}
              className={
                idx === 0
                  ? "text-xl font-medium text-white"
                  : "text-sm text-neutral-400 border-b border-neutral-800 pb-2"
              }
            >
              {line}
            </p>
          ))}
        </section>

        {/* Preview + 3 lines + Type / Page switcher */}
        <section id="preview" className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 rounded-2xl border border-neutral-700 bg-neutral-900/60 p-3">
            {/* Clickable preview box */}
            <button
              type="button"
              onClick={handleOpenCard}
              className="sm:col-span-7 relative min-h-[180px] rounded-xl border border-neutral-700 bg-neutral-950 p-3 text-left flex flex-col justify-between hover:border-neutral-400 transition group"
            >
              <span className="inline-flex w-fit rounded-md border border-neutral-600 bg-neutral-900 px-2 py-0.5 text-xs text-neutral-200">
                {active.badge}
              </span>

              <div className="space-y-1">
                <p className="text-sm font-medium text-white">{active.title}</p>
                <p className="text-xs text-neutral-400 group-hover:text-neutral-200 transition">
                  Tap to open message card →
                </p>
              </div>
            </button>

            {/* 3 lines beside preview */}
            <div className="sm:col-span-5 flex flex-col justify-center gap-3 px-1 py-2">
              {active.lines.map((text) => (
                <div
                  key={text}
                  className="border-b border-neutral-800 pb-2 text-xs text-neutral-300 last:border-b-0"
                >
                  {text}
                </div>
              ))}
            </div>
          </div>

          {/* Type / Page bar */}
          <div
            id="switcher"
            className="flex items-center justify-between rounded-xl border border-neutral-700 px-4 py-2.5 text-sm"
          >
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMode("type")}
                className={
                  mode === "type"
                    ? "font-semibold text-white underline underline-offset-4"
                    : "text-neutral-400 hover:text-neutral-200"
                }
              >
                Type
              </button>
              <span className="text-neutral-600">|</span>
              <button
                type="button"
                onClick={() => setMode("page")}
                className={
                  mode === "page"
                    ? "font-semibold text-white underline underline-offset-4"
                    : "text-neutral-400 hover:text-neutral-200"
                }
              >
                Page
              </button>
            </div>

            <button
              type="button"
              onClick={handleOpenCard}
              className="text-xs text-neutral-300 hover:text-white"
            >
              Open card
            </button>
          </div>
        </section>

        {/* Bottom CTA */}
        <footer className="pt-2">
          <button
            type="button"
            onClick={handleOpenCard}
            className="w-full rounded-full border border-neutral-500 bg-white text-neutral-950 py-3.5 px-6 text-sm font-semibold tracking-wide hover:bg-neutral-200 transition"
          >
            Built me this
          </button>
        </footer>
      </div>

      {/* Card modal leading to a message */}
      {cardOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Send message"
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
          onClick={() => setCardOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-neutral-700 bg-neutral-900 p-5 space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-wider text-neutral-400">
                  {BRAND_NAME} · {active.title}
                </p>
                <h2 className="text-base font-semibold text-white">
                  Message Card
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setCardOpen(false)}
                className="rounded-lg border border-neutral-700 px-2.5 py-1 text-xs text-neutral-300 hover:bg-neutral-800"
              >
                Close
              </button>
            </div>

            {sent ? (
              <div className="rounded-xl border border-emerald-700/60 bg-emerald-950/40 p-4 text-sm text-emerald-200 space-y-3">
                <p>Message ready to send.</p>
                <button
                  type="button"
                  onClick={() => setCardOpen(false)}
                  className="rounded-full bg-white text-neutral-950 px-4 py-2 text-xs font-semibold"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSendMessage} className="space-y-3">
                <textarea
                  rows={4}
                  value={customNote}
                  onChange={(e) => setCustomNote(e.target.value)}
                  className="w-full rounded-xl border border-neutral-700 bg-neutral-950 p-3 text-sm text-neutral-100 focus:outline-none focus:border-neutral-400"
                />
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="flex-1 rounded-full bg-white text-neutral-950 py-2.5 text-sm font-semibold hover:bg-neutral-200 transition"
                  >
                    Send message
                  </button>
                  <a
                    href={`mailto:hello@example.com?subject=${encodeURIComponent(
                      `${BRAND_NAME} — ${active.title}`
                    )}&body=${encodeURIComponent(customNote)}`}
                    className="rounded-full border border-neutral-600 px-4 py-2.5 text-sm text-neutral-200 hover:bg-neutral-800 transition"
                  >
                    Email
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
