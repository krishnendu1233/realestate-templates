import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/r1" className="font-bold text-lg text-slate-900">
          {siteConfig.brandName}
        </Link>
        <div className="flex gap-4 text-sm font-medium text-slate-600">
          <Link href="/r1" className="hover:text-emerald-700">Home</Link>
          <Link href="/r1/properties" className="hover:text-emerald-700">Listings</Link>
          <Link href="/r1/about" className="hover:text-emerald-700">About</Link>
          <Link href="/r1/contacts" className="hover:text-emerald-700">Contact</Link>
        </div>
      </div>
    </nav>
  );
}

