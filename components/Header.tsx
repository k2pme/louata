"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useStore } from "./Store";
import ProgressiveImage from "./ProgressiveImage";
import { NAV } from "@/lib/nav";
import { BRAND } from "@/lib/data";
import { useFocusTrap } from "@/lib/useFocusTrap";
import { useScrollLock } from "@/lib/useScrollLock";

function Currency() {
  const { currency, setCurrency } = useStore();
  return (
    <div className="cur" role="group" aria-label="Devise">
      <button aria-pressed={currency === "XAF"} onClick={() => setCurrency("XAF")}>FCFA</button>
      <button aria-pressed={currency === "CAD"} onClick={() => setCurrency("CAD")}>CAD</button>
    </div>
  );
}

export default function Header() {
  const path = usePathname();
  const { count, setCartOpen } = useStore();
  const [menu, setMenu] = useState(false);
  const menuRef = useRef<HTMLElement>(null);
  const badge = useRef<HTMLSpanElement>(null), prev = useRef(count);
  useFocusTrap(menuRef, menu);
  useEffect(() => {
    if (count > prev.current && badge.current && !matchMedia("(prefers-reduced-motion: reduce)").matches)
      badge.current.animate([{ transform: "scale(1)" }, { transform: "scale(1.6)", background: "#c47a52" }, { transform: "scale(1)" }], { duration: 480, easing: "cubic-bezier(.3,1.6,.5,1)" });
    prev.current = count;
  }, [count]);
  const isOn = (href: string) => path === href || path.startsWith(href + "/");

  useScrollLock(menu);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [menu]);

  return (
    <>
      <header>
        <div className="wrap nav">
          <Link href="/" className="logo" aria-label={`${BRAND.name}, accueil`} onClick={() => setMenu(false)}>
            <ProgressiveImage src="/brand/logo-louata-mot-clair.png" alt={`${BRAND.name} — ${BRAND.promise}`} width={154} height={46} eager className="logo-img" />
          </Link>
          <nav className="links" aria-label="Navigation principale">
            {NAV.map(([href, label]) => (
              <Link key={href} href={href} className={isOn(href) ? "on" : undefined} aria-current={isOn(href) ? "page" : undefined}>{label}</Link>
            ))}
          </nav>
          <div className="nav-right">
            <Currency />
            <button className="cart-btn" aria-label={`Ouvrir le panier, ${count} article(s)`} onClick={() => { setMenu(false); setCartOpen(true); }}>
              <svg className="bag" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8z" /><path d="M9 10V7a3 3 0 0 1 6 0v3" /></svg>
              <span className="cart-label">Panier</span> <span className="badge" ref={badge}>{count}</span>
            </button>
            <button className="burger" aria-label="Menu" aria-expanded={menu} aria-controls="mmenu" onClick={e => { const h = e.currentTarget.closest("header")!.getBoundingClientRect().bottom; document.documentElement.style.setProperty("--mtop", `${Math.round(h)}px`); setMenu(m => !m); }}>
              <span /><span />
            </button>
          </div>
        </div>
      </header>
      <nav id="mmenu" ref={menuRef} data-lenis-prevent className={`mmenu${menu ? " on" : ""}`} aria-label="Menu mobile" aria-hidden={!menu}>
        <Link href="/" className={path === "/" ? "on" : undefined} onClick={() => setMenu(false)} tabIndex={menu ? 0 : -1}>Accueil</Link>
        {NAV.map(([href, label]) => (
          <Link key={href} href={href} className={isOn(href) ? "on" : undefined} onClick={() => setMenu(false)} tabIndex={menu ? 0 : -1}>{label}</Link>
        ))}
        <Currency />
        <small>{BRAND.city} — depuis {BRAND.founded}</small>
      </nav>
    </>
  );
}
