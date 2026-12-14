"use client";

import { useState } from "react";

const faqs = [
  ["What is RentSimple?", "RentSimple is an independent, locally owned property management company serving Northern Virginia since 2009. It manages long-term rental homes from offices in Herndon, Gainesville and Arlington, and guarantees owners’ rent."],
  ["How much does RentSimple charge?", "RentSimple charges 6.5% or 8% of monthly rent, plus a $99 setup fee, a leasing fee of one month’s rent and a renewal fee of 25% of one month’s rent. Military and Foreign Service owners get their first two months free."],
  ["How fast will my home rent?", "RentSimple homes averaged 8.4 days on market in 2023. Listings go to 50+ sites with Zillow Premier placement, professional photos and a 3D or video tour."],
  ["Will tenants contact me directly?", "No. Tenants only ever contact RentSimple, including a 24/7 emergency repair line, so owners are never on call."],
  ["Who does the repairs?", "Vetted local contractors do the repairs, coordinated and overseen by your dedicated property manager under RentSimple’s vetted contractor pledge."],
  ["Is RentSimple a franchise?", "No. RentSimple is independent and 100% local, not part of a national franchise."],
  ["Does RentSimple manage Airbnb or short-term rentals?", "No. RentSimple manages long-term leases only and does not manage Airbnb or VRBO rentals."],
] as const;

export default function FaqList() {
  const [open, setOpen] = useState(0);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {faqs.map(([q, a], i) => {
        const isOpen = open === i;
        return (
          <div key={q} style={{ background: "#fff", border: "1px solid #E7E4DA", borderRadius: 20 }}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? -1 : i)}
              style={{ width: "100%", minHeight: 64, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, padding: "12px 24px", background: "none", border: 0, textAlign: "left", font: "inherit", fontWeight: 700, fontSize: 17, color: "#1C2B3A", cursor: "pointer" }}
            >
              {q}
              <span style={{ fontSize: 24, color: "#0F2A44" }}>{isOpen ? "−" : "+"}</span>
            </button>
            {isOpen ? <div style={{ padding: "0 24px 22px", color: "#4A5866" }}>{a}</div> : null}
          </div>
        );
      })}
    </div>
  );
}
