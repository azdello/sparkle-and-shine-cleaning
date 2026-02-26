"use client";

import { useState } from "react";

const FAQ = [
  {
    q: "Do you offer NDIS cleaning?",
    a: "Yes. We support plan-managed and self-managed participants. We can follow a checklist, communicate clearly, and keep services consistent.",
  },
  {
    q: "Do I need to provide equipment?",
    a: "No — we bring premium products and tools. If you have sensitivities or preferred products, we’re happy to use them.",
  },
  {
    q: "Can you do same-day bookings?",
    a: "If we have capacity, yes. The quickest way is the contact form or a call — we’ll confirm availability ASAP.",
  },
  {
    q: "What areas do you service?",
    a: "Across Melbourne metro (and nearby). If you’re unsure, send your suburb and we’ll confirm.",
  },
];

export default function FAQAccordion() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {FAQ.map((item, i) => {
        const isOpen = open === i;
        return (
          <button
            key={item.q}
            onClick={() => setOpen(isOpen ? null : i)}
            className="w-full text-left glass p-5 sm:p-6 transition hover:bg-white/5"
          >
            <div className="flex items-center justify-between gap-4">
              <h4 className="text-base sm:text-lg font-extrabold">{item.q}</h4>
              <span className="text-white/70 text-sm">{isOpen ? "−" : "+"}</span>
            </div>
            <div
              className={[
                "grid transition-all duration-300 ease-out",
                isOpen ? "grid-rows-[1fr] mt-3" : "grid-rows-[0fr] mt-0",
              ].join(" ")}
            >
              <div className="overflow-hidden text-sm text-white/75 leading-relaxed">
                {item.a}
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}