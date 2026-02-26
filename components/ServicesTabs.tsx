"use client";

import { useMemo, useState } from "react";

const SERVICES = [
  {
    key: "residential",
    title: "Residential",
    desc: "Premium home cleans that feel hotel-fresh.",
    bullets: ["Regular & deep cleans", "Kitchen & bathroom detail", "Bedrooms, living areas"],
  },
  {
    key: "ndis",
    title: "NDIS Cleaning",
    desc: "Respectful, reliable support aligned to participant needs.",
    bullets: ["Plan-managed & self-managed", "Consistent cleaners if preferred", "Clear checklists & notes"],
  },
  {
    key: "endoflease",
    title: "End of Lease",
    desc: "Agent-ready results with a detailed checklist.",
    bullets: ["Oven & rangehood", "Walls spot-clean", "Bathrooms descaled & polished"],
  },
  {
    key: "commercial",
    title: "Commercial",
    desc: "Professional spaces maintained to a premium standard.",
    bullets: ["Offices & studios", "After-hours available", "High-touch surface focus"],
  },
] as const;

export default function ServicesTabs() {
  const [active, setActive] = useState<(typeof SERVICES)[number]["key"]>("residential");
  const current = useMemo(() => SERVICES.find((s) => s.key === active)!, [active]);

  return (
    <div className="glass p-5 sm:p-6">
      <div className="flex flex-wrap gap-2">
        {SERVICES.map((s) => (
          <button
            key={s.key}
            onClick={() => setActive(s.key)}
            className={[
              "rounded-full px-4 py-2 text-sm font-extrabold transition",
              "border border-white/10 bg-white/5 hover:bg-white/10",
              active === s.key ? "bg-white/15 border-white/20" : "",
            ].join(" ")}
          >
            {s.title}
          </button>
        ))}
      </div>

      <div className="mt-6">
        <h3 className="text-xl font-extrabold">{current.title}</h3>
        <p className="mt-2 text-white/70 max-w-2xl">{current.desc}</p>
        <ul className="mt-4 space-y-2 text-sm text-white/80">
          {current.bullets.map((b) => (
            <li key={b} className="flex gap-2">
              <span className="mt-[6px] h-2 w-2 rounded-full bg-[hsl(var(--purple))]" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}