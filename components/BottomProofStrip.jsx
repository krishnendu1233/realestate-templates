export default function BottomProofStrip({
  whatsappNumber = "916296845688",
}) {
  const points = [
  {
    label: "Why a site stops deal leakage",
    text: "Buyers compare the same flat across portals and still doubt unverified PDFs. One clean link holds RERA numbers, floor plans, pricing, and location proof—so serious families and NRIs call with intent instead of bargaining on forwards.",
  },
  {
    label: "How I take the load off your desk",
    text: "You do not need to write copy, manage hosting, or chase designers. Share your active mandates, preferred call/WhatsApp flow, and photos whenever ready—I structure the pages, wire direct inquiries, and launch in about 7 days.",
  },
 ];

  const helpHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Hi, I want to know how your real estate website setup works for my listings."
  )}`;

  return (
    <section
      aria-label="Why a website and how I help"
      className="mt-8 border-t border-zinc-900 pt-5 text-[#f4f4f5]"
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {points.map((item) => (
          <div
            key={item.label}
            className="border border-zinc-900 bg-zinc-950/60 p-3.5"
          >
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#39ff14]">
              {item.label}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-zinc-400 sm:text-sm">
              {item.text}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400">
        <span>No tech setup on your side—swap in real property photos whenever ready.</span>
        <a
          href={helpHref}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-[#39ff14] underline-offset-4 hover:underline"
        >
          Ask on WhatsApp →
        </a>
      </div>
    </section>
  );
}
