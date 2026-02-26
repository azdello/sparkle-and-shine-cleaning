import Link from "next/link";

const nav = [
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Our Services" },
  { href: "/contact", label: "Contact" },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/60 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link href="/" className="group inline-flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-2xl bg-white/5 ring-1 ring-white/10">
            ✦
          </span>
          <div className="leading-tight">
            <div className="text-sm font-semibold tracking-wide text-white">
              Sparkle &amp; Shine
            </div>
            <div className="text-xs text-white/60">Luxury Cleaning</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {nav.map((i) => (
            <Link
              key={i.href}
              href={i.href}
              className="text-sm font-medium text-white/80 hover:text-white transition"
            >
              {i.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="tel:0480039477"
            className="hidden rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white/90 hover:bg-white/10 sm:inline-flex"
          >
            Call 0480 039 477
          </a>

          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full bg-[#A78BFA] px-4 py-2 text-sm font-extrabold text-black hover:brightness-110 transition"
          >
            Book Now
          </Link>

          <details className="relative lg:hidden">
            <summary className="cursor-pointer list-none rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm font-semibold text-white/90 hover:bg-white/10">
              Menu
            </summary>
            <div className="absolute right-0 mt-2 w-64 overflow-hidden rounded-3xl border border-white/10 bg-black/95 shadow-2xl">
              <div className="p-2">
                {nav.map((i) => (
                  <Link
                    key={i.href}
                    href={i.href}
                    className="block rounded-2xl px-4 py-3 text-sm font-semibold text-white/80 hover:bg-white/5 hover:text-white"
                  >
                    {i.label}
                  </Link>
                ))}
                <Link
                  href="/contact"
                  className="mt-2 block rounded-2xl bg-[#A78BFA] px-4 py-3 text-center text-sm font-extrabold text-black hover:brightness-110"
                >
                  Book Now
                </Link>
              </div>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}