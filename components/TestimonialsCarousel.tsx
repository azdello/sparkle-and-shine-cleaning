"use client";

import { useMemo, useState } from "react";

const REVIEWS = [
  {
    name: "Amelia, Southbank",
    text: "Genuinely luxury-level. Bathroom looked brand new and the whole place felt like a hotel.",
  },
  {
    name: "Daniel, Glen Waverley",
    text: "On time, professional, and the attention to detail was unreal. We rebooked immediately.",
  },
  {
    name: "NDIS Participant (Plan Managed)",
    text: "Respectful and consistent service. Clear communication and everything done to the checklist.",
  },
];

export default function TestimonialsCarousel() {
  const [idx, setIdx] = useState(0);
  const current = useMemo(() => REVIEWS[idx], [idx]);

  return (
    <div className="glass p-6 sm:p-8">
      <p className="text-lg sm:text-xl font-extrabold leading-snug">
        “{current.text}”
      </p>
      <p className="mt-3 text-sm text-white/70">— {current.name}</p>

      <div className="mt-6 flex items-center gap-2">
        <button
          className="btnGhost !px-4 !py-2"
          onClick={() => setIdx((v) => (v - 1 + REVIEWS.length) % REVIEWS.length)}
        >
          Prev
        </button>
        <button
          className="btnPrimary !px-4 !py-2"
          onClick={() => setIdx((v) => (v + 1) % REVIEWS.length)}
        >
          Next
        </button>

        <div className="ml-auto flex gap-2">
          {REVIEWS.map((_, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              className={[
                "h-2.5 w-2.5 rounded-full transition",
                i === idx ? "bg-[hsl(var(--purple))]" : "bg-white/20 hover:bg-white/30",
              ].join(" ")}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}