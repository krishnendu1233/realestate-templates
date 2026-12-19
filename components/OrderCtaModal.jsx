"use client";

import { useEffect, useMemo, useState } from "react";

const DEFAULT_ADDONS = [
  { id: "logo", label: "Logo Design", price: 2500 },
  { id: "language", label: "Extra Language (e.g. Hindi / Marathi)", price: 2000 },
];

export default function OrderCtaModal({
  label = "Customize & Order",
  packageName = "R1 — Broker Listing Page",
  basePrice = 10000,
  extraPagePrice = 2000,
  maxExtraPages = 10,
  addons = DEFAULT_ADDONS,
  className = "",
}) {
  const [open, setOpen] = useState(false);
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [extraPages, setExtraPages] = useState(0);
  const [projectDetails, setProjectDetails] = useState("");
  const [contact, setContact] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const toggleAddon = (id) => {
    setSubmitted(false);
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const totalPrice = useMemo(() => {
    const addonsTotal = addons
      .filter((a) => selectedAddons.includes(a.id))
      .reduce((sum, a) => sum + a.price, 0);
    return basePrice + addonsTotal + extraPages * extraPagePrice;
  }, [addons, selectedAddons, basePrice, extraPages, extraPagePrice]);

  const formatINR = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setSubmitted(false);
          setOpen(true);
        }}
        className={`inline-flex items-center justify-center border border-[#39ff14] bg-[#39ff14] px-5 py-3 text-sm font-semibold text-[#050606] transition hover:brightness-110 ${className}`}
      >
        {label}
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 p-0 backdrop-blur-sm sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="max-h-[92vh] w-full max-w-lg overflow-y-auto border border-zinc-800 bg-[#050606] p-5 text-[#f4f4f5]">
            <div className="flex items-start justify-between border-b border-zinc-800 pb-3">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#39ff14]">
                  Quick Checkout
                </p>
                <h3 className="mt-0.5 text-lg font-semibold">{packageName}</h3>
                <p className="text-xs text-zinc-400">
                  Base: {formatINR(basePrice)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close checkout"
                className="border border-zinc-700 px-2.5 py-1 text-xs text-zinc-300 hover:border-[#39ff14] hover:text-[#39ff14]"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              {/* Extra Services */}
              <div className="space-y-2">
                <div className="text-xs uppercase tracking-wider text-zinc-400">
                  Extra Services
                </div>
                {addons.map((addon) => {
                  const checked = selectedAddons.includes(addon.id);
                  return (
                    <label
                      key={addon.id}
                      className={`flex cursor-pointer items-center justify-between border px-3 py-2.5 text-sm transition ${
                        checked
                          ? "border-[#39ff14] bg-zinc-950 text-[#f4f4f5]"
                          : "border-zinc-800 bg-zinc-950/60 text-zinc-300"
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleAddon(addon.id)}
                          className="accent-[#39ff14]"
                        />
                        <span>{addon.label}</span>
                      </span>
                      <span className="text-xs font-medium text-[#39ff14]">
                        +{formatINR(addon.price)}
                      </span>
                    </label>
                  );
                })}
              </div>

              {/* Extra Pages (Max 10, ₹2,000 each) */}
              <div className="flex items-center justify-between border border-zinc-800 bg-zinc-950 px-3 py-2.5">
                <div>
                  <div className="text-sm font-medium">Extra Pages</div>
                  <div className="text-xs text-zinc-400">
                    Max {maxExtraPages} · {formatINR(extraPagePrice)} each
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setExtraPages((p) => Math.max(0, p - 1));
                    }}
                    disabled={extraPages <= 0}
                    className="h-8 w-8 border border-zinc-700 text-sm disabled:opacity-40"
                  >
                    −
                  </button>
                  <span className="w-6 text-center text-sm font-semibold text-[#39ff14]">
                    {extraPages}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setExtraPages((p) => Math.min(maxExtraPages, p + 1));
                    }}
                    disabled={extraPages >= maxExtraPages}
                    className="h-8 w-8 border border-zinc-700 text-sm disabled:opacity-40"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Project Details */}
              <div className="space-y-2">
                <label className="block text-xs uppercase tracking-wider text-zinc-400">
                  Project Details
                </label>
                <input
                  type="text"
                  required
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="Your name & WhatsApp number"
                  className="w-full border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-[#f4f4f5] placeholder:text-zinc-500 focus:border-[#39ff14] focus:outline-none"
                />
                <textarea
                  rows={3}
                  required
                  value={projectDetails}
                  onChange={(e) => setProjectDetails(e.target.value)}
                  placeholder="City/area, RERA or listing count, target launch notes..."
                  className="w-full border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-[#f4f4f5] placeholder:text-zinc-500 focus:border-[#39ff14] focus:outline-none"
                />
              </div>

              {/* Total + Submit */}
              <div className="flex items-center justify-between border-t border-zinc-800 pt-3">
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-zinc-400">
                    Estimated Total
                  </div>
                  <div className="text-xl font-semibold text-[#39ff14]">
                    {formatINR(totalPrice)}
                  </div>
                </div>
                <button
                  type="submit"
                  className="border border-[#39ff14] bg-[#39ff14] px-5 py-2.5 text-sm font-semibold text-[#050606] hover:brightness-110"
                >
                  Confirm Request
                </button>
              </div>

              {submitted && (
                <p className="border border-[#39ff14]/40 bg-[#39ff14]/10 p-3 text-xs text-[#f4f4f5]">
                  Summary ready for {packageName} ({formatINR(totalPrice)}, +{extraPages} pages). Connect this submit handler to WhatsApp or your API route to save leads.
                </p>
              )}
            </form>
          </div>
        </div>
      )}
    </>
  );
}
