"use client";

import { useEffect, useMemo, useState } from "react";

const DEFAULT_ADDONS = [
  { id: "logo", label: "Logo Design", price: 2500 },
  { id: "language", label: "Extra Language (Hindi / Marathi / Bengali / Telugu)", price: 2000 },
];

export default function OrderCtaModal({
  label = "Customize & Order",
  packageName = "R1 — Broker Listing Page",
  basePrice = 10000,
  packages = [],
  selectedPackageId,
  onSelectPackage,
  onOpenModal,
  extraPagePrice = 2000,
  maxExtraPages = 10,
  addons = DEFAULT_ADDONS,
  whatsappNumber = "916296845688",
  className = "",
}) {
  const [open, setOpen] = useState(false);
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [extraPages, setExtraPages] = useState(0);
  const [projectDetails, setProjectDetails] = useState("");
  const [contact, setContact] = useState("");

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const activePkg = useMemo(() => {
    if (!packages.length) return { id: "custom", title: packageName, basePrice };
    return packages.find((p) => p.id === selectedPackageId) || packages[0];
  }, [packages, selectedPackageId, packageName, basePrice]);

  const effectiveBasePrice = activePkg?.basePrice ?? basePrice;
  const effectivePackageName = activePkg?.title ?? packageName;

  const toggleAddon = (id) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedAddonLabels = useMemo(
    () => addons.filter((a) => selectedAddons.includes(a.id)),
    [addons, selectedAddons]
  );

  const totalPrice = useMemo(() => {
    const addonsTotal = selectedAddonLabels.reduce((sum, a) => sum + a.price, 0);
    return effectiveBasePrice + addonsTotal + extraPages * extraPagePrice;
  }, [selectedAddonLabels, effectiveBasePrice, extraPages, extraPagePrice]);

  const formatINR = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  const handleSubmit = (e) => {
    e.preventDefault();

    const addonLines =
      selectedAddonLabels.length > 0
        ? selectedAddonLabels.map((a) => `- ${a.label} (+${formatINR(a.price)})`).join("\n")
        : "- None";

    const message = [
      `New Website Request: ${effectivePackageName}`,
      `Base: ${formatINR(effectiveBasePrice)}`,
      `Extra Services:\n${addonLines}`,
      `Extra Pages: ${extraPages} (max ${maxExtraPages}, ${formatINR(extraPagePrice)}/page)`,
      `Estimated Total: ${formatINR(totalPrice)}`,
      `Client: ${contact}`,
      `Project Details: ${projectDetails}`,
    ].join("\n");

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <button
        type="button"
        onClick={() => {
          onOpenModal?.();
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
                  WhatsApp Order · Confirmed Selection
                </p>
                <h3 className="mt-0.5 text-lg font-semibold">{effectivePackageName}</h3>
                <p className="text-xs text-zinc-400">Base: {formatINR(effectiveBasePrice)}</p>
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
              {packages.length > 0 && (
                <div className="space-y-1.5">
                  <label
                    htmlFor="package-select"
                    className="block text-xs uppercase tracking-wider text-zinc-400"
                  >
                    Confirm Website Type
                  </label>
                  <select
                    id="package-select"
                    value={activePkg.id}
                    onChange={(e) => {
                      const picked = packages.find((p) => p.id === e.target.value);
                      if (picked) onSelectPackage?.(picked);
                    }}
                    className="w-full border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-[#f4f4f5] focus:border-[#39ff14] focus:outline-none"
                  >
                    {packages.map((pkg) => (
                      <option key={pkg.id} value={pkg.id}>
                        {pkg.title} ({pkg.price})
                      </option>
                    ))}
                  </select>
                </div>
              )}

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
                    onClick={() => setExtraPages((p) => Math.max(0, p - 1))}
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
                    onClick={() => setExtraPages((p) => Math.min(maxExtraPages, p + 1))}
                    disabled={extraPages >= maxExtraPages}
                    className="h-8 w-8 border border-zinc-700 text-sm disabled:opacity-40"
                  >
                    +
                  </button>
                </div>
              </div>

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
                  placeholder="Area/city, RERA or listings, launch notes..."
                  className="w-full border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-[#f4f4f5] placeholder:text-zinc-500 focus:border-[#39ff14] focus:outline-none"
                />
              </div>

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
                  Send on WhatsApp
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
