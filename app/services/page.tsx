import type { Metadata } from "next";
import Link from "next/link";
import Section from "@/components/site/Section";

const phone = "0480 039 477";
const siteUrl = "https://sparkleandshinecleaning.com.au";

export const metadata: Metadata = {
  title: "Cleaning Services Melbourne | Commercial, Office & NDIS Cleaning",
  description:
    "Sparkle & Shine Cleaning provides luxury commercial cleaning in Melbourne including office, clinic, retail, warehouse and NDIS cleaning services. Consistent teams, quality checks, no lock-in contracts.",
  keywords: [
    "cleaning services melbourne",
    "commercial cleaning melbourne",
    "office cleaning melbourne",
    "ndis cleaning melbourne",
    "clinic cleaning melbourne",
    "medical cleaning melbourne",
    "retail cleaning melbourne",
    "warehouse cleaning melbourne",
    "strata cleaning melbourne",
  ],
  alternates: { canonical: "/services" },
};

function Card({
  title,
  bullets,
  id,
}: {
  title: string;
  bullets: string[];
  id: string;
}) {
  return (
    <div
      id={id}
      className="scroll-mt-24 rounded-3xl border border-white/10 bg-white/5 p-7"
    >
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-xl font-extrabold text-white">{title}</h3>
        <Link
          href="/contact"
          className="shrink-0 rounded-full bg-[#A78BFA] px-4 py-2 text-xs font-extrabold text-black hover:brightness-110"
        >
          Get quote
        </Link>
      </div>

      <ul className="mt-4 grid gap-2 text-sm text-white/70 sm:grid-cols-2">
        {bullets.map((b) => (
          <li
            key={b}
            className="rounded-2xl border border-white/10 bg-black/40 px-4 py-3"
          >
            {b}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function ServicesPage() {
  return (
    <div>
      {/* HERO */}
      <section className="border-b border-white/10 bg-black">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-white/70">
              Melbourne • Luxury finish • Reliable standards
            </div>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Cleaning Services Melbourne
            </h1>

            <p className="mt-4 text-sm text-white/70 sm:text-base">
              Luxury <strong>commercial cleaning in Melbourne</strong> including{" "}
              <strong>office cleaning</strong>, <strong>clinic cleaning</strong>,{" "}
              <strong>retail</strong>, <strong>warehouse</strong>, strata/common areas — plus{" "}
              <strong>NDIS cleaning services</strong> delivered with respect and consistency.
            </p>

            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex w-full items-center justify-center rounded-full bg-[#A78BFA] px-6 py-3 text-sm font-extrabold text-black hover:brightness-110 sm:w-auto"
              >
                Book a Free Quote
              </Link>
              <a
                href={`tel:${phone.replaceAll(" ", "")}`}
                className="inline-flex w-full items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-extrabold text-white/90 hover:bg-white/10 sm:w-auto"
              >
                Call {phone}
              </a>
            </div>

            {/* quick jumps */}
            <div className="mt-7 flex flex-wrap justify-center gap-2 text-xs">
              {[
                ["Commercial", "#commercial"],
                ["Office", "#office"],
                ["Clinic", "#medical"],
                ["Retail", "#retail"],
                ["Warehouse", "#warehouse"],
                ["Strata", "#strata"],
                ["End of Lease", "#endoflease"],
                ["NDIS", "#ndis"],
              ].map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 font-semibold text-white/80 hover:bg-white/10"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* COMMERCIAL */}
      <Section
        eyebrow="Commercial Cleaning"
        title="Commercial Cleaning Melbourne"
        subtitle="Reliable, quality-checked cleaning for workplaces across Melbourne with flexible schedules and clear scopes."
      >
        <div className="grid gap-4">
          <Card
            id="commercial"
            title="Commercial Cleaning (General)"
            bullets={[
              "Tailored scope and checklist per site",
              "After-hours, early starts, weekends available",
              "Quality checks and issue follow-up",
              "No lock-in contracts",
            ]}
          />

          <Card
            id="office"
            title="Office Cleaning Melbourne"
            bullets={[
              "Desks, meeting rooms and touchpoints",
              "Kitchens, bins, consumables (as agreed)",
              "Restrooms, floors, glass, entryways",
              "Consistent teams and routine standards",
            ]}
          />

          <Card
            id="medical"
            title="Clinic & Medical Cleaning Melbourne"
            bullets={[
              "High-touch disinfection routines",
              "Waiting rooms and treatment areas",
              "Hygiene-first restrooms and amenities",
              "Documented checklist suitable for audits",
            ]}
          />

          <Card
            id="retail"
            title="Retail Cleaning Melbourne"
            bullets={[
              "Floors, glass, and front-of-house presentation",
              "Change rooms and staff areas",
              "Flexible hours around trading",
              "Spill response routines (as agreed)",
            ]}
          />

          <Card
            id="warehouse"
            title="Warehouse & Industrial Cleaning Melbourne"
            bullets={[
              "Lunch rooms, amenities and shared spaces",
              "Dust control and sweep routines",
              "Office + warehouse combined scope",
              "Safety-aware work practices",
            ]}
          />

          <Card
            id="strata"
            title="Strata & Common Area Cleaning Melbourne"
            bullets={[
              "Lobbies, lifts, stairwells",
              "Rubbish room presentation",
              "Routine reporting / checks",
              "Professional, low-disruption service",
            ]}
          />

          <Card
            id="endoflease"
            title="Commercial End of Lease / Fit-out Cleans"
            bullets={[
              "Detailed reset cleans for handover",
              "Kitchens, bathrooms and surfaces",
              "Glass, skirting, and touchpoints",
              "Optional deep-detail add-ons",
            ]}
          />
        </div>
      </Section>

      {/* NDIS */}
      <Section
        eyebrow="NDIS Cleaning"
        title="NDIS Cleaning Services Melbourne"
        subtitle="Participant-focused cleaning delivered with respect, comfort and consistent standards."
      >
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-7 lg:col-span-2">
            <h3 className="text-xl font-extrabold text-white" id="ndis">
              What NDIS cleaning can include
            </h3>
            <p className="mt-2 text-sm text-white/70">
              Scopes are tailored to your needs, routines and preferences. We keep communication clear
              and deliver a calm, professional service.
            </p>

            <ul className="mt-4 grid gap-2 text-sm text-white/70 sm:grid-cols-2">
              {[
                "Kitchen and food-prep areas",
                "Bathrooms and toilet hygiene",
                "Vacuuming and mopping",
                "Dusting and surfaces",
                "Bins and general tidiness",
                "Checklist-based consistency",
              ].map((b) => (
                <li
                  key={b}
                  className="rounded-2xl border border-white/10 bg-black/40 px-4 py-3"
                >
                  {b}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-[#A78BFA] px-6 py-3 text-sm font-extrabold text-black hover:brightness-110"
              >
                Request NDIS Cleaning
              </Link>
              <a
                href={`tel:${phone.replaceAll(" ", "")}`}
                className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-extrabold text-white/90 hover:bg-white/10"
              >
                Call {phone}
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-black/40 p-7">
            <div className="text-sm font-extrabold text-white">Our approach</div>
            <div className="mt-3 grid gap-2 text-sm text-white/70">
              {[
                "Respect & comfort first",
                "Clear scope & communication",
                "Consistent standards every visit",
                "Flexible scheduling",
              ].map((x) => (
                <div
                  key={x}
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
                >
                  {x}
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section
        eyebrow="FAQ"
        title="Cleaning Services FAQ"
        subtitle="Common questions about our commercial and NDIS cleaning services in Melbourne."
      >
        <div className="mx-auto max-w-4xl space-y-3">
          {[
            {
              q: "Do you offer NDIS cleaning in Melbourne?",
              a: "Yes. We provide participant-focused NDIS cleaning services across Melbourne with clear checklists and respectful support.",
            },
            {
              q: "Do you do commercial cleaning after hours?",
              a: "Yes. We offer after-hours, early morning and weekend schedules to minimise disruption to your workplace.",
            },
            {
              q: "Are there lock-in contracts?",
              a: "No. Our service is designed to retain you through quality and reliability—no lock-in contracts.",
            },
            {
              q: "What types of sites do you clean?",
              a: "Offices, clinics, allied health, retail, warehouses/industrial sites, and strata/common areas.",
            },
          ].map((f) => (
            <details
              key={f.q}
              className="rounded-3xl border border-white/10 bg-white/5 p-6"
            >
              <summary className="cursor-pointer text-sm font-extrabold text-white">
                {f.q}
              </summary>
              <p className="mt-2 text-sm text-white/70">{f.a}</p>
            </details>
          ))}
        </div>
      </Section>

      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "Sparkle & Shine Cleaning",
              areaServed: "Melbourne, Victoria, Australia",
              telephone: phone,
              url: siteUrl,
              description:
                "Luxury commercial, office, retail and NDIS cleaning services across Melbourne. Quality-checked teams, flexible scheduling, and no lock-in contracts.",
            },
            {
              "@context": "https://schema.org",
              "@type": "ItemList",
              name: "Sparkle & Shine Cleaning Services",
              itemListElement: [
                { "@type": "Service", name: "Commercial Cleaning Melbourne" },
                { "@type": "Service", name: "Office Cleaning Melbourne" },
                { "@type": "Service", name: "Clinic & Medical Cleaning Melbourne" },
                { "@type": "Service", name: "Retail Cleaning Melbourne" },
                { "@type": "Service", name: "Warehouse & Industrial Cleaning Melbourne" },
                { "@type": "Service", name: "Strata & Common Area Cleaning Melbourne" },
                { "@type": "Service", name: "Commercial End of Lease Cleaning Melbourne" },
                { "@type": "Service", name: "NDIS Cleaning Services Melbourne" },
              ],
            },
            {
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: [
                {
                  "@type": "Question",
                  name: "Do you offer NDIS cleaning in Melbourne?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Yes. We provide participant-focused NDIS cleaning services across Melbourne with clear checklists and respectful support.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Do you do commercial cleaning after hours?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Yes. We offer after-hours, early morning and weekend schedules to minimise disruption to your workplace.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Are there lock-in contracts?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "No. Our service is designed to retain you through quality and reliability—no lock-in contracts.",
                  },
                },
                {
                  "@type": "Question",
                  name: "What types of sites do you clean?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Offices, clinics, allied health, retail, warehouses/industrial sites, and strata/common areas.",
                  },
                },
              ],
            },
          ]),
        }}
      />
    </div>
  );
}