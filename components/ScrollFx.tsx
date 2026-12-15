"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Moteur d'effets au scroll : chaque [data-sd] visible reçoit --p (0 = entre par le bas, 1 = sort par le haut).
 * Seuls les éléments à l'écran sont recalculés (IntersectionObserver), et une variable n'est réécrite que si elle change.
 */
export default function ScrollFx() {
  const path = usePathname();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    const live = new Set<HTMLElement>();
    const last = new WeakMap<HTMLElement, string>();
    let ticking = false;
    const set = (el: HTMLElement, k: string, v: string) => {
      if (k === "--p" ? last.get(el) === v : el.style.getPropertyValue(k) === v) return;
      if (k === "--p") last.set(el, v);
      el.style.setProperty(k, v);
    };

    const tick = () => {
      ticking = false;
      const vh = innerHeight;
      const hero = document.querySelector<HTMLElement>(".hero");
      if (hero && hero.offsetHeight) set(hero, "--hp", Math.min(1, Math.max(0, scrollY / hero.offsetHeight)).toFixed(3));
      live.forEach(el => {
        const r = el.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
        set(el, "--p", p.toFixed(3));
        if (el.dataset.sd === "end") {
          const rest = root.scrollHeight - (scrollY + vh);
          set(el, "--q", (1 - Math.min(1, Math.max(0, rest / (vh * .9)))).toFixed(3));
        }
        if (el.dataset.sd === "words") {
          const ws = el.querySelectorAll<HTMLElement>(".w"), n = ws.length, q = Math.min(1, Math.max(0, (p - .15) / .4));
          ws.forEach((x, i) => { const o = Math.min(1, Math.max(.14, q * n - i + .14)).toFixed(2); if (x.style.opacity !== o) x.style.opacity = o; });
        }
      });
    };
    const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(tick); } };

    // Ne suivre que les éléments proches de l'écran
    const io = new IntersectionObserver(es => {
      es.forEach(e => { const el = e.target as HTMLElement; if (e.isIntersecting) live.add(el); else live.delete(el); });
      req();
    }, { rootMargin: "200px 0px" });
    const watch = () => document.querySelectorAll<HTMLElement>("[data-sd]").forEach(el => io.observe(el));
    watch();
    const mo = new MutationObserver(watch);
    const main = document.querySelector("main");
    if (main) mo.observe(main, { childList: true, subtree: true });

    // Inclinaison 3D des cartes produits au survol
    const hover = matchMedia("(hover: hover)").matches;
    const move = (e: PointerEvent) => {
      const v = (e.target as Element | null)?.closest?.<HTMLElement>(".card .visual");
      if (!v) return;
      const r = v.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      v.style.transform = `perspective(800px) rotateY(${(x - .5) * 10}deg) rotateX(${(.5 - y) * 10}deg) translateY(-6px)`;
      v.style.setProperty("--gx", x * 100 + "%"); v.style.setProperty("--gy", y * 100 + "%");
    };
    const out = (e: PointerEvent) => {
      const v = (e.target as Element | null)?.closest?.<HTMLElement>(".card .visual");
      if (v && !v.contains(e.relatedTarget as Node | null)) v.style.transform = "";
    };

    addEventListener("scroll", req, { passive: true });
    addEventListener("resize", req);
    if (hover) { document.addEventListener("pointermove", move, { passive: true }); document.addEventListener("pointerout", out); }
    tick();
    return () => {
      removeEventListener("scroll", req); removeEventListener("resize", req);
      document.removeEventListener("pointermove", move); document.removeEventListener("pointerout", out);
      io.disconnect(); mo.disconnect(); live.clear();
    };
  }, [path]);

  return null;
}
