import Link from "next/link";

export default function PreviewBox({
  title = "R1 Demo",
  summary = "Clean real-estate showcase layout with lead capture.",
  imageUrl = "",
  imageAlt = "Template preview",
  type = "Landing + Listings",
  page = "1 Page",
  price = "$499",
  demoHref = "/r1/demotype",
  onOrder,
  orderHref = "#order",
}) {
  return (
    <div className="border border-zinc-800 bg-[#050606] p-4 text-[#f4f4f5] sm:p-5">
      {/* Top row: 16:9 preview + summary */}
      <div className="grid gap-4 md:grid-cols-[1.45fr_1fr] md:items-start">
        <div className="relative aspect-[16/9] w-full overflow-hidden border border-zinc-800 bg-zinc-950">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={imageAlt}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col justify-between p-4">
              <span className="text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                Preview Canvas
              </span>
              <span className="text-sm font-medium text-zinc-300">
                {title}
              </span>
            </div>
          )}

          <Link
            href={demoHref}
            className="absolute left-3 top-3 inline-flex items-center border border-[#39ff14] bg-[#050606]/90 px-2.5 py-1 text-xs font-semibold text-[#39ff14] transition hover:bg-[#39ff14] hover:text-[#050606]"
          >
            Preview
          </Link>
        </div>

        <div className="flex flex-col justify-between gap-3 pt-1">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#39ff14]">
              Template Spec
            </p>
            <h2 className="mt-1 text-lg font-semibold tracking-tight">
              {title}
            </h2>
            <p className="mt-2 text-sm text-zinc-400">{summary}</p>
          </div>
        </div>
      </div>

      {/* Bottom row: Type, Page, Price + Order button */}
      <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-zinc-800 pt-4 sm:grid-cols-4 sm:items-stretch">
        <div className="border border-zinc-800 bg-zinc-950 px-3 py-2.5">
          <div className="text-[11px] uppercase tracking-wider text-zinc-500">
            Type
          </div>
          <div className="mt-0.5 text-sm font-medium text-[#f4f4f5]">
            {type}
          </div>
        </div>

        <div className="border border-zinc-800 bg-zinc-950 px-3 py-2.5">
          <div className="text-[11px] uppercase tracking-wider text-zinc-500">
            Page
          </div>
          <div className="mt-0.5 text-sm font-medium text-[#f4f4f5]">
            {page}
          </div>
        </div>

        <div className="border border-zinc-800 bg-zinc-950 px-3 py-2.5">
          <div className="text-[11px] uppercase tracking-wider text-zinc-500">
            Price
          </div>
          <div className="mt-0.5 text-sm font-semibold text-[#39ff14]">
            {price}
          </div>
        </div>

        {onOrder ? (
          <button
            type="button"
            onClick={onOrder}
            className="flex items-center justify-center border border-[#39ff14] bg-[#39ff14] px-4 py-2.5 text-sm font-semibold text-[#050606] transition hover:brightness-110"
          >
            Order
          </button>
        ) : (
          <Link
            href={orderHref}
            className="flex items-center justify-center border border-[#39ff14] bg-[#39ff14] px-4 py-2.5 text-sm font-semibold text-[#050606] transition hover:brightness-110"
          >
            Order
          </Link>
        )}
      </div>
    </div>
  );
}
