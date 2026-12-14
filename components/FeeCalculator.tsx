"use client";

import { useState } from "react";

const money = (n: number) => "$" + Math.round(n).toLocaleString("en-US");

export default function FeeCalculator() {
  const [rent, setRent] = useState(3000);
  const fee65 = money(rent * 0.065);
  const fee8 = money(rent * 0.08);
  const fee9 = money(rent * 0.09);
  const save = money((rent * 0.09 - rent * 0.065) * 12);

  return (
    <section id="calculator" style={{ padding: "0 0 88px" }}>
      <div className="wrap">
        <div style={{ background: "#fff", border: "1px solid #E7E4DA", borderRadius: 36, padding: 48, display: "flex", flexWrap: "wrap", gap: 48 }}>
          <div style={{ flex: "1 1 380px", minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 800, letterSpacing: ".12em", textTransform: "uppercase", color: "#4A5866" }}>Fee calculator</div>
            <h2 className="d h2" style={{ fontSize: 46, lineHeight: 1.05, fontWeight: 800, margin: "14px 0 28px", color: "#0F2A44" }}>
              See exactly what you’d pay.
            </h2>
            <label style={{ display: "block", fontWeight: 700, fontSize: 15 }}>
              Your monthly rent
              <div className="d" style={{ fontSize: 56, fontWeight: 800, color: "#0F2A44", margin: "8px 0 4px" }}>
                {money(rent)}
              </div>
              <input
                type="range"
                min={1500}
                max={8000}
                step={50}
                value={rent}
                onChange={(e) => setRent(Number(e.target.value))}
                aria-label="Monthly rent"
              />
            </label>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "#5A6876" }}>
              <span>$1,500</span>
              <span>$8,000</span>
            </div>
          </div>
          <div style={{ flex: "1.2 1 440px", minWidth: 0, display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 24px", borderRadius: 20, background: "#0F2A44", color: "#fff" }}>
              <div>
                <div style={{ fontWeight: 700 }}>Lease Fast · 6.5%</div>
                <div style={{ fontSize: 13, opacity: 0.8 }}>per month</div>
              </div>
              <div className="d" style={{ fontSize: 36, fontWeight: 800 }}>
                {fee65}
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 24px", borderRadius: 20, border: "1.5px solid #0F2A44" }}>
              <div>
                <div style={{ fontWeight: 700, color: "#0F2A44" }}>Full Showcase · 8%</div>
                <div style={{ fontSize: 13, color: "#5A6876" }}>per month</div>
              </div>
              <div className="d" style={{ fontSize: 36, fontWeight: 800, color: "#0F2A44" }}>
                {fee8}
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 24px", borderRadius: 20, background: "#EFEDE5", color: "#4A5866" }}>
              <div>
                <div style={{ fontWeight: 700 }}>Typical manager · 9%</div>
                <div style={{ fontSize: 13 }}>midpoint of the 8–10% average</div>
              </div>
              <div className="d" style={{ fontSize: 36, fontWeight: 800 }}>
                {fee9}
              </div>
            </div>
            <div style={{ padding: "18px 24px", borderRadius: 20, background: "#00A8E1", color: "#0F2A44", fontWeight: 700, fontSize: 17 }}>
              You keep about{" "}
              <span className="d" style={{ fontSize: 24, fontWeight: 800 }}>
                {save}
              </span>{" "}
              more a year with Lease Fast.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
