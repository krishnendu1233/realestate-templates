import Link from "next/link";

export default function SiteFooter({ whatsappNumber = "916296845688" }) {
  const waHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Hi KD Serves, I want to discuss a real estate website."
  )}`;

  return (
    <footer className="mt-14 border-t border-zinc-900 pt-6 text-xs text-zinc-500">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <p className="text-zinc-400">
          KD Serves · Real estate sites for Indian brokers · ~7-day launch
        </p>
        <div className="flex flex-wrap items-center gap-5">
          <Link href="/r1" className="hover:text-[#39ff14]">
            R1 Demo
          </Link>
          <Link href="/contact" className="hover:text-[#39ff14]">
            Contact
          </Link>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#39ff14] hover:underline"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </footer>
  );
}
