import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-black">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-4">
        <div className="space-y-4">
          <div className="text-lg font-extrabold text-white">
            Sparkle &amp; Shine Cleaning
          </div>
          <p className="text-sm text-white/70">
            Premium commercial, office, retail, and NDIS cleaning services across
            Melbourne. Quiet, consistent, and quality-checked.
          </p>

          <div className="space-y-2 text-sm text-white/80">
            <div className="text-white/60">Melbourne, Victoria, Australia</div>
            <a className="block hover:text-white" href="mailto:info@sparkleandshinecleaning.com.au">
              info@sparkleandshinecleaning.com.au
            </a>
            <a className="block hover:text-white" href="tel:0480039477">
              0480 039 477
            </a>
          </div>
        </div>

        <div className="space-y-3">
          <div className="text-sm font-extrabold text-white">Quick Links</div>
          <div className="grid gap-2 text-sm">
            <Link className="text-white/70 hover:text-white" href="/about">About Us</Link>
            <Link className="text-white/70 hover:text-white" href="/services">Our Services</Link>
            <Link className="text-white/70 hover:text-white" href="/commercial-cleaning">Commercial Cleaning</Link>
            <Link className="text-white/70 hover:text-white" href="/ndis-cleaning">NDIS Cleaning</Link>
            <Link className="text-white/70 hover:text-white" href="/contact">Contact</Link>
          </div>
        </div>

        <div className="space-y-3">
          <div className="text-sm font-extrabold text-white">Services</div>
          <div className="grid gap-2 text-sm">
            <Link className="text-white/70 hover:text-white" href="/services#office">Office Cleaning</Link>
            <Link className="text-white/70 hover:text-white" href="/services#medical">Medical &amp; Clinic Cleaning</Link>
            <Link className="text-white/70 hover:text-white" href="/services#retail">Retail Cleaning</Link>
            <Link className="text-white/70 hover:text-white" href="/services#warehouse">Warehouse &amp; Industrial</Link>
            <Link className="text-white/70 hover:text-white" href="/services#strata">Strata &amp; Common Areas</Link>
          </div>
        </div>

        <div className="space-y-4">
          <div className="text-sm font-extrabold text-white">Need a quote?</div>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
            <div className="text-sm font-semibold text-white/80">
              Get a free site assessment
            </div>
            <div className="mt-2 text-2xl font-extrabold text-white">
              0480 039 477
            </div>
            <Link
              href="/contact"
              className="mt-4 inline-flex w-full items-center justify-center rounded-2xl bg-[#A78BFA] px-4 py-3 text-sm font-extrabold text-black hover:brightness-110"
            >
              Book Now
            </Link>
            <p className="mt-3 text-xs text-white/60">
              No lock-in contracts. 24/7 availability for urgent cleans.
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-6">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            © {new Date().getFullYear()} Sparkle &amp; Shine Cleaning. All rights reserved.
          </div>
          <div className="flex gap-4">
            <Link className="hover:text-white" href="/privacy">Privacy</Link>
            <Link className="hover:text-white" href="/terms">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}