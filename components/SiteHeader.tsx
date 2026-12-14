"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { menuTabs, menus } from "@/lib/menus";

const chevron = (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (!root.current?.contains(e.target as Node)) setOpen(null);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(null);
        setMobile(false);
      }
    }
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    setOpen(null);
    setMobile(false);
  }, [pathname]);

  const menu = open ? menus[open] : null;
  const estimateHref = pathname === "/" ? "#estimate" : "/#estimate";

  return (
    <div ref={root}>
      <div style={{ background: "#0F2A44", color: "#fff", fontSize: 13 }}>
        <div className="wrap" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 8, minHeight: 40 }}>
          <div style={{ display: "flex", gap: 20, alignItems: "center", flexWrap: "wrap" }}>
            <a href="tel:7035746119" style={{ textDecoration: "none", fontWeight: 700 }}>
              (703) 574-6119
            </a>
            <span style={{ opacity: 0.8 }}>24/7 emergency repair line · Serving NoVA since 2009</span>
          </div>
          <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
            <a href="/#estimate" style={{ textDecoration: "none" }}>
              Available rentals
            </a>
            <a href="tel:7035746119" style={{ textDecoration: "none" }}>
              Maintenance request
            </a>
            <a href="/#estimate" style={{ textDecoration: "none", fontWeight: 700 }}>
              Owner portal →
            </a>
          </div>
        </div>
      </div>

      <header className="site-header">
        <div className="wrap" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24, minHeight: 84, flexWrap: "wrap", position: "relative" }}>
          <Link href="/" style={{ width: 170, height: 52, background: "#EEF1F4", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: "#5A6876", textDecoration: "none" }}>
            RentSimple logo
          </Link>
          <nav className="hide-sm" style={{ display: "flex", gap: 22, alignItems: "center" }} aria-label="Main">
            {menuTabs.map((tab) => {
              const active = open === tab || (tab === "Pricing" && pathname === "/pricing");
              return (
                <button
                  key={tab}
                  type="button"
                  className="nl"
                  aria-expanded={open === tab}
                  aria-haspopup="true"
                  onClick={() => setOpen((cur) => (cur === tab ? null : tab))}
                  style={{ boxShadow: active ? "inset 0 -3px 0 #00A8E1" : undefined, fontWeight: 700 }}
                >
                  {tab}
                  {chevron}
                </button>
              );
            })}
          </nav>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <button type="button" className="menu-toggle" aria-expanded={mobile} onClick={() => setMobile((v) => !v)}>
              Menu
            </button>
            <a href={estimateHref} className="btn" style={{ background: "#00A8E1", color: "#0F2A44" }}>
              Free rental analysis
            </a>
          </div>
        </div>

        {menu && open && (
          <div className="mega" role="region" aria-label={`${open} menu`}>
            <div className="mega-panel">
              <div className="mega-cols">
                {menu.cols.map((col) => (
                  <div key={col.title}>
                    <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: ".12em", textTransform: "uppercase", color: "#5A6876", padding: "0 14px 8px" }}>
                      {col.title}
                    </div>
                    {col.links.map((link) => (
                      <a key={link.t} href={link.href} className="ml" onClick={() => window.setTimeout(() => setOpen(null), 0)}>
                        <span style={{ fontWeight: 700, fontSize: 16, color: "#0F2A44" }}>{link.t}</span>
                        {link.d ? <span style={{ fontSize: 13, color: "#5A6876" }}>{link.d}</span> : null}
                      </a>
                    ))}
                  </div>
                ))}
              </div>
              <div className="mega-promo">
                <div>
                  <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: ".12em", textTransform: "uppercase", color: "#00A8E1" }}>{menu.promo.kicker}</div>
                  <div className="d" style={{ fontSize: 30, fontWeight: 800, lineHeight: 1.1, margin: "12px 0 12px" }}>
                    {menu.promo.title}
                  </div>
                  <div style={{ fontSize: 15, opacity: 0.85 }}>{menu.promo.body}</div>
                </div>
                <a
                  href={menu.promo.href}
                  onClick={() => window.setTimeout(() => setOpen(null), 0)}
                  style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", minHeight: 52, borderRadius: 999, background: "#00A8E1", color: "#0F2A44", fontWeight: 700, textDecoration: "none", marginTop: 20 }}
                >
                  {menu.promo.cta}
                </a>
              </div>
            </div>
          </div>
        )}

        <div className={`mobile-panel${mobile ? " open" : ""}`}>
          <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {menuTabs.map((tab) => (
              <div key={tab}>
                <button type="button" className="nl" style={{ fontWeight: 700 }} aria-expanded={open === tab} onClick={() => setOpen((cur) => (cur === tab ? null : tab))}>
                  {tab}
                  {chevron}
                </button>
                {open === tab && (
                  <div style={{ display: "flex", flexDirection: "column", paddingLeft: 8 }}>
                    {menus[tab].cols.flatMap((col) =>
                      col.links.map((link) => (
                        <a key={link.t} href={link.href} className="ml" onClick={() => window.setTimeout(() => setMobile(false), 0)}>
                          <span style={{ fontWeight: 700, color: "#0F2A44" }}>{link.t}</span>
                          {link.d ? <span style={{ fontSize: 13, color: "#5A6876" }}>{link.d}</span> : null}
                        </a>
                      )),
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </header>
    </div>
  );
}
