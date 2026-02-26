import Link from "next/link";
import Reveal from "@/components/Reveal";
import ServicesTabs from "@/components/ServicesTabs";
import FAQAccordion from "@/components/FAQAccordion";
import TestimonialsCarousel from "@/components/TestimonialsCarousel";

export default function HomePage() {
  return (
    <main className="text-center">
      {/* HERO */}
      <section className="containerX pt-14 sm:pt-20 pb-10">
        <div className="flex flex-col items-center">
          <Reveal>
            <div className="pill justify-center">Sparkle &amp; Shine Cleaning • Luxury Care</div>
          </Reveal>

          <Reveal delay={0.06}>
            <h1 className="mt-5 text-4xl sm:text-6xl font-black leading-[1.05] max-w-4xl mx-auto">
              Luxury cleaning that feels{" "}
              <span className="text-[hsl(var(--purple))]">effortless</span>.
            </h1>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="mt-5 max-w-2xl mx-auto text-white/70 text-base sm:text-lg">
              Premium residential, end of lease, commercial, and{" "}
              <strong>NDIS cleaning</strong> across Melbourne. Meticulous detail,
              calm professionalism, and a finish you can feel.
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/contact" className="btnPrimary">
                Get a quote
              </Link>
              <Link href="/services" className="btnGhost">
                View services
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.22}>
            <div className="mt-10 flex flex-wrap justify-center gap-3 text-sm text-white/70">
              <span className="glass px-4 py-2">Police-checked staff</span>
              <span className="glass px-4 py-2">Eco options available</span>
              <span className="glass px-4 py-2">NDIS-friendly service</span>
              <span className="glass px-4 py-2">Satisfaction-first</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SERVICES BAND */}
      <section className="mt-4">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="rounded-[32px] border border-white/10 bg-white/[0.03] p-6 sm:p-10">
            <div className="flex flex-col items-center gap-4">
              <Reveal>
                <h2 className="text-2xl sm:text-4xl font-black">Services</h2>
                <p className="mt-2 text-white/70 max-w-2xl mx-auto">
                  Choose the service you need — we’ll tailor the clean and confirm availability fast.
                </p>
              </Reveal>

              <Reveal delay={0.04}>
                <Link href="/services" className="btnGhost !px-5 !py-2.5">
                  Full service list
                </Link>
              </Reveal>
            </div>

            <div className="mt-6">
              <Reveal delay={0.06}>
                <div className="mx-auto max-w-3xl">
                  <ServicesTabs />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* PREMIUM STANDARD */}
<section className="containerX py-14 sm:py-20">
  {/* Heading */}
  <div className="mx-auto max-w-3xl text-center">
    <h2 className="text-2xl sm:text-4xl font-black">A premium standard — every time</h2>
    <p className="mt-2 text-white/70">
      We’re built for clients who notice details. Our process is calm, consistent, and high-end.
    </p>
  </div>

  {/* Cards (fixed layout) */}
  <div className="mt-10 grid gap-6 mx-auto max-w-6xl grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 place-items-stretch">
    <div className="glass p-6 sm:p-7 text-center h-full">
      <h3 className="text-xl font-extrabold">Detail-first checklists</h3>
      <p className="mt-2 text-white/70">
        Structured, room-by-room standards so nothing gets missed — ideal for end-of-lease and NDIS support.
      </p>
    </div>

    <div className="glass p-6 sm:p-7 text-center h-full">
      <h3 className="text-xl font-extrabold">Luxury finish</h3>
      <p className="mt-2 text-white/70">
        Crisp edges, polished surfaces, and that “fresh hotel” feel — without harsh intensity.
      </p>
    </div>

    <div className="glass p-6 sm:p-7 text-center h-full">
      <h3 className="text-xl font-extrabold">Respectful, reliable</h3>
      <p className="mt-2 text-white/70">
        Professional communication, punctual arrivals, and care in every space.
      </p>
    </div>

    <div className="glass p-6 sm:p-7 text-center h-full">
      <h3 className="text-xl font-extrabold">NDIS cleaning support</h3>
      <p className="mt-2 text-white/70">
        We can work with routines, preferences, and service notes. Clear updates and consistent quality.
      </p>
    </div>
  </div>
</section>

      {/* TESTIMONIALS */}
      <section className="containerX pb-14 sm:pb-20">
        <div className="flex flex-col items-center gap-4">
          <Reveal>
            <h2 className="text-2xl sm:text-4xl font-black">What clients say</h2>
            <p className="mt-2 text-white/70 max-w-2xl mx-auto">
              Real feedback from Melbourne clients.
            </p>
          </Reveal>

          <Reveal delay={0.04}>
            <Link href="/contact" className="btnPrimary !px-5 !py-2.5">
              Book a clean
            </Link>
          </Reveal>
        </div>

        <div className="mt-6 flex justify-center">
          <Reveal delay={0.06}>
            <div className="w-full max-w-3xl">
              <TestimonialsCarousel />
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="containerX pb-16 sm:pb-24">
        <Reveal>
          <h2 className="text-2xl sm:text-4xl font-black">FAQs</h2>
          <p className="mt-2 text-white/70 max-w-2xl mx-auto">
            Quick answers — if you want something specific, message us and we’ll confirm.
          </p>
        </Reveal>

        <div className="mt-6 flex justify-center">
          <Reveal delay={0.06}>
            <div className="w-full max-w-3xl">
              <FAQAccordion />
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.12}>
          <div className="mt-10 flex justify-center">
            <div className="glass p-6 sm:p-8 w-full max-w-4xl">
              <h3 className="text-xl font-extrabold">Ready for a luxury-level clean?</h3>
              <p className="mt-1 text-white/70 max-w-2xl mx-auto">
                Tell us your suburb + service type — we’ll reply with availability and a quote.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <Link href="/contact" className="btnPrimary">
                  Get a quote
                </Link>
                <Link href="/services" className="btnGhost">
                  View services
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}