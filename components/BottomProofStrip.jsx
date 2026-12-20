export default function BottomProofStrip({
  whatsappNumber = "916296845688",
}) {
  const helpHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Hi, I want to know how your real estate website setup works for my listings."
  )}`;

  return (
    <article
      aria-label="Why Indian brokers need a website and how I help"
      className="mt-12 max-w-3xl space-y-5 border-t border-zinc-900 pt-8 text-[#f4f4f5]"
    >
      <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#39ff14]">
        Why A Site, Not Just Forwards
      </p>

      <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
        Portals start conversations. Your own link closes trust.
      </h2>

      <p className="text-sm leading-7 text-zinc-300 sm:text-base">
        Buyers compare the same flat across portals and still hesitate over
        forwarded PDFs. When a serious family or NRI opens one clean page with
        your RERA details, floor plans, pricing, and location context, they
        stop bargaining like it is a rumor and call with real intent.
      </p>

      <p className="text-sm leading-7 text-zinc-400 sm:text-base">
        How I help is simple: you do not have to wrestle with layouts, hosting,
        or inquiry forms. Send your active mandates, preferred WhatsApp flow,
        and photos whenever ready—I structure the pages, wire direct calls, and
        get you live in about seven days, then swap in fresh site shoots as
        inventory moves.
      </p>

      <p className="text-sm leading-7 text-zinc-300 sm:text-base">
        Zero tech drama on your desk, and every lead stays in your own WhatsApp
        instead of disappearing inside a portal inbox.{" "}
        <a
          href={helpHref}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-[#39ff14] underline-offset-4 hover:underline"
        >
          Ask how the setup fits your mandates →
        </a>
      </p>
    </article>
  );
}
