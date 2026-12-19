import Link from 'next/link';
import { ArrowLeft, MessageCircle } from 'lucide-react';

const WHATSAPP_NUMBER = '916296845688'; // Replace with your number

export default function DemoBar({ code = 'R1', price = '₹10K' }) {
  const msg = `Hi! I'm checking out the ${code} (${price}) demo on KDserves and want to build a similar website.`;
  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

  return (
    <div className="sticky top-0 z-50 bg-black text-white border-b border-cyan-400/30 px-3 py-2">
      <div className="max-w-5xl mx-auto flex items-center justify-between gap-2 text-xs">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-cyan-400 font-medium transition"
        >
          <ArrowLeft size={14} />
          <span>Back to Vault</span>
        </Link>

        <span className="hidden sm:inline-block text-[11px] text-zinc-400">
          Demo: <strong className="text-white">{code}</strong> ({price})
        </span>

        <a
          href={waUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-400 text-black font-bold hover:bg-green-300 transition"
        >
          <MessageCircle size={13} />
          <span>Contact</span>
        </a>
      </div>
    </div>
  );
}
