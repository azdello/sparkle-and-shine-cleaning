import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Sparkle & Shine Cleaning for commercial and NDIS cleaning in Melbourne. Request a free quote assessment and tailored cleaning checklist.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div>
      <section className="border-b border-white/10 bg-black">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-white/70">
              Free quote assessment • Fast response
            </div>
            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Book Your Cleaning Quote
            </h1>
            <p className="mt-4 text-sm text-white/70 sm:text-base">
              Tell us what you need and we’ll confirm scope, schedule and pricing.
              Commercial + NDIS cleaning available across Melbourne.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 lg:grid-cols-5">
          {/* FORM */}
          <div className="lg:col-span-3">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-8">
              <h2 className="text-xl font-extrabold text-white">Request a quote</h2>
              <p className="mt-2 text-sm text-white/70">
                We’ll respond ASAP to arrange a site visit or confirm details.
              </p>

              <form className="mt-6 grid gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="grid gap-2">
                    <span className="text-xs font-semibold text-white/70">Name</span>
                    <input
                      className="h-12 rounded-2xl border border-white/10 bg-black/50 px-4 text-sm text-white placeholder:text-white/40 outline-none focus:border-[#A78BFA]/60"
                      placeholder="Your full name"
                      name="name"
                    />
                  </label>

                  <label className="grid gap-2">
                    <span className="text-xs font-semibold text-white/70">Phone</span>
                    <input
                      className="h-12 rounded-2xl border border-white/10 bg-black/50 px-4 text-sm text-white placeholder:text-white/40 outline-none focus:border-[#A78BFA]/60"
                      placeholder="e.g. 04xx xxx xxx"
                      name="phone"
                    />
                  </label>
                </div>

                <label className="grid gap-2">
                  <span className="text-xs font-semibold text-white/70">Email</span>
                  <input
                    className="h-12 rounded-2xl border border-white/10 bg-black/50 px-4 text-sm text-white placeholder:text-white/40 outline-none focus:border-[#A78BFA]/60"
                    placeholder="you@company.com"
                    name="email"
                  />
                </label>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="grid gap-2">
                    <span className="text-xs font-semibold text-white/70">Service type</span>
                    <select
                      name="service"
                      className="h-12 rounded-2xl border border-white/10 bg-black/50 px-4 text-sm text-white outline-none focus:border-[#A78BFA]/60"
                      defaultValue="Commercial Cleaning"
                    >
                      <option>Commercial Cleaning</option>
                      <option>Office Cleaning</option>
                      <option>Clinic / Medical Cleaning</option>
                      <option>Retail Cleaning</option>
                      <option>Warehouse / Industrial</option>
                      <option>Strata / Common Areas</option>
                      <option>NDIS Cleaning</option>
                      <option>Commercial End of Lease</option>
                    </select>
                  </label>

                  <label className="grid gap-2">
                    <span className="text-xs font-semibold text-white/70">
                      Preferred frequency
                    </span>
                    <select
                      name="frequency"
                      className="h-12 rounded-2xl border border-white/10 bg-black/50 px-4 text-sm text-white outline-none focus:border-[#A78BFA]/60"
                      defaultValue="Weekly"
                    >
                      <option>One-off</option>
                      <option>Weekly</option>
                      <option>Fortnightly</option>
                      <option>Daily</option>
                      <option>Custom</option>
                    </select>
                  </label>
                </div>

                <label className="grid gap-2">
                  <span className="text-xs font-semibold text-white/70">Message</span>
                  <textarea
                    name="message"
                    rows={5}
                    className="rounded-2xl border border-white/10 bg-black/50 px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none focus:border-[#A78BFA]/60"
                    placeholder="Tell us about your space (size, location, access hours, priority areas)..."
                  />
                </label>

                <button
                  type="button"
                  className="mt-2 inline-flex h-12 items-center justify-center rounded-full bg-[#A78BFA] px-6 text-sm font-extrabold text-black hover:brightness-110"
                >
                  Submit Request
                </button>

                <p className="text-xs text-white/50">
                  This form is UI-only right now. Tell me if you want Formspree or Resend and I’ll wire it up.
                </p>
              </form>
            </div>
          </div>

          {/* INFO */}
          <div className="lg:col-span-2">
            <div className="space-y-4">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <div className="text-sm font-extrabold text-white">Call us</div>
                <a
                  href="tel:0480039477"
                  className="mt-2 block text-2xl font-extrabold text-white hover:text-white/90"
                >
                  0480 039 477
                </a>
                <p className="mt-2 text-sm text-white/70">
                  Fast booking support for commercial and NDIS cleaning.
                </p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <div className="text-sm font-extrabold text-white">Service area</div>
                <p className="mt-2 text-sm text-white/70">
                  Melbourne and surrounding suburbs. After-hours and weekend availability.
                </p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <div className="text-sm font-extrabold text-white">What happens next?</div>
                <ul className="mt-3 grid gap-2 text-sm text-white/70">
                  <li className="rounded-2xl border border-white/10 bg-black/40 px-4 py-3">
                    We confirm scope & site details
                  </li>
                  <li className="rounded-2xl border border-white/10 bg-black/40 px-4 py-3">
                    We propose a checklist + schedule
                  </li>
                  <li className="rounded-2xl border border-white/10 bg-black/40 px-4 py-3">
                    You get a clear quote + start date
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}