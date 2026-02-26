import type { Metadata } from "next";
import Link from "next/link";
import Section from "@/components/site/Section";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Sparkle & Shine Cleaning — a luxury cleaning brand providing commercial and NDIS cleaning services across Melbourne with consistent standards and quality checks.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div>
      <section className="border-b border-white/10 bg-black">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-white/70">
              Luxury finish • Professional standards
            </div>
            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              About Sparkle &amp; Shine Cleaning
            </h1>
            <p className="mt-4 text-sm text-white/70 sm:text-base">
              We’re built for businesses and participants who want a premium clean delivered with
              consistency, respect and clear communication.
            </p>
          </div>
        </div>
      </section>

      <Section
        eyebrow="Our approach"
        title="Luxury Cleaning That’s Actually Reliable"
        subtitle="A premium finish is meaningless without operational consistency. We deliver both."
      >
        <div className="grid gap-4 lg:grid-cols-3">
          {[
            {
              title: "Consistent standards",
              desc: "We tailor a site checklist and keep the quality stable week after week.",
            },
            {
              title: "Professional teams",
              desc: "Respectful, punctual, and detail-focused — suited to offices, clinics, retail and NDIS.",
            },
            {
              title: "Flexible scheduling",
              desc: "After-hours, early starts, weekends — built around your operations and routines.",
            },
          ].map((c) => (
            <div
              key={c.title}
              className="rounded-3xl border border-white/10 bg-white/5 p-7"
            >
              <div className="text-lg font-extrabold text-white">{c.title}</div>
              <p className="mt-2 text-sm text-white/70">{c.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-3xl border border-white/10 bg-black/40 p-8">
          <h2 className="text-2xl font-extrabold text-white">Our promise</h2>
          <p className="mt-3 text-sm text-white/70">
            If you’re after a luxury cleaning brand — quiet, premium and consistent — you’re in the
            right place. We focus on presentation, hygiene and reliability.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/services"
              className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-extrabold text-white/90 hover:bg-white/10"
            >
              Explore services
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-[#A78BFA] px-6 py-3 text-sm font-extrabold text-black hover:brightness-110"
            >
              Get a quote
            </Link>
          </div>
        </div>
      </Section>
    </div>
  );
}