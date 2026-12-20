import Link from "next/link";

export default function R1Navbar() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-gray-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2.5 sm:gap-4 sm:px-6 sm:py-3">
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <Link
            href="/"
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded border border-gray-300 px-2 py-1 text-xs font-medium text-gray-700 transition hover:border-gray-900 hover:text-gray-950"
          >
            ← Back
          </Link>
          <Link
            href="/r1"
            className="whitespace-nowrap text-xs font-semibold tracking-tight text-gray-950 sm:text-base"
          >
            Siliguri Realty
          </Link>
        </div>

        <nav
          aria-label="Demo navigation"
          className="flex min-w-0 items-center gap-3 overflow-x-auto whitespace-nowrap text-xs font-medium text-gray-600 sm:gap-6 sm:text-sm"
        >
          <Link href="/r1" className="shrink-0 transition hover:text-gray-950">
            Home
          </Link>
          <Link href="/r1/properties" className="shrink-0 transition hover:text-gray-950">
            Properties
          </Link>
          <Link href="/r1/contacts" className="shrink-0 transition hover:text-gray-950">
            Contact
          </Link>
          <Link href="/r1/about" className="shrink-0 transition hover:text-gray-950">
            About
          </Link>
        </nav>
      </div>
    </header>
  );
}
