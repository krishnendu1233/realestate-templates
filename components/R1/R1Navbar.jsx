import Link from "next/link";

export default function R1Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1 rounded border border-gray-300 px-2.5 py-1 text-xs font-medium text-gray-700 transition hover:border-gray-900 hover:text-gray-950"
          >
            ← Back
          </Link>
          <Link
            href="/r1"
            className="text-sm font-semibold tracking-tight text-gray-950 sm:text-base"
          >
            Siliguri Realty
          </Link>
        </div>

        <nav
          aria-label="Demo navigation"
          className="flex items-center gap-4 text-xs font-medium text-gray-600 sm:gap-6 sm:text-sm"
        >
          <Link href="/r1" className="transition hover:text-gray-950">
            Home
          </Link>
          <Link href="/r1/properties" className="transition hover:text-gray-950">
            Properties
          </Link>
          <Link href="/r1/contacts" className="transition hover:text-gray-950">
            Contact
          </Link>
          <Link href="/r1/about" className="transition hover:text-gray-950">
            About
          </Link>
        </nav>
      </div>
    </header>
  );
}
