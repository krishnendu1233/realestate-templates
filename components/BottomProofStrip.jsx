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
      <p className="text-[11px] font-bold tracking-[0.2em] text-[#39ff14]">
        Why A Site, Not Just Forwards
      </p>

      <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
        Portals bring noise, not conviction. Your own link carries the weight.
      </h2>

      <p className="text-sm leading-7 text-zinc-300 sm:text-base">
        Most buyers already know the building before they say hello.
        They see the same flat on three apps, get five forwarded brochures in a day,
        and still aren't sure who actually has the mandate.
        When a family—or an NRI checking late at night—opens one clean page with your RERA number,
        clear floor plans, honest pricing, and nearby roads, the conversation warms up.
        They stop grilling you like a rumor and start asking when they can visit.
      </p>

      <p className="text-sm leading-7 text-zinc-400 sm:text-base">
        You don't need to become a tech person to make that happen. You don't have to pick layouts, manage hosting, or figure out forms on your own. Just tell me which properties you're actively pushing, how you like calls and WhatsApp chats to come in, and share whatever photos you have today. I build the pages, hook up your number, and get you live in about a week—and when a unit closes or a fresh shoot arrives, we update it without starting over.
      </p>

      <p className="text-sm leading-7 text-zinc-300 sm:text-base">
        Start with one clean Indian mandate site first. Once your local pipeline is humming, the same foundation can expand later—extra languages, regional pages, or international buyer flows—without throwing away what you already built.
        ​No agency talk, no homework after launch, and no inquiries sitting in someone else's inbox—just your name, your inventory, and buyers who already feel comfortable calling you.{" "}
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
