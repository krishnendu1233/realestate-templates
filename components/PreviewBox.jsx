import Link from "next/link";

export default function PreviewBox({
  title = "R1 — Agent & Listing Vault",
  summary = "Built for property showcases, inquiry capture, and fast 7-day launch.",
  type = "Real Estate",
  page = "5 Pages",
  price = "₹10,000",
  demoHref = "/r1",
  onOrder,
  orderHref = "/order",
}) {
  return (
    <div className="border border-zinc-900 bg-zinc-950/60 p-4 text-[#f4f4f5]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold tracking-tight">{title}</h2>
          <p className="mt-1 text-sm text-zinc-400">{summary}</p>
        </div>
        <Link
          href={demoHref}
          className="shrink-0 text-xs font-medium text-[#39ff14] underline-offset-4 hover:underline"
        >
          Preview →
        </Link>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-900 pt-3 text-xs text-zinc-400">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span>{type}</span>
          <span aria-hidden="true">·</span>
          <span>{page}</span>
          <span aria-hidden="true">·</span>
          <span className="font-semibold text-[#f4f4f5]">{price}</span>
        </div>

        {onOrder ? (
          <button
            type="button"
            onClick={onOrder}
            className="border border-zinc-700 px-3 py-1.5 font-medium text-[#f4f4f5] transition hover:border-[#39ff14] hover:text-[#39ff14]"
          >
            Order
          </button>
        ) : (
          <Link
            href={orderHref}
            className="border border-zinc-700 px-3 py-1.5 font-medium text-[#f4f4f5] transition hover:border-[#39ff14] hover:text-[#39ff14]"
          >
            Order
          </Link>
        )}
      </div>
    </div>
  );
}
