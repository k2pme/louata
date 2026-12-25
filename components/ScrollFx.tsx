"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { useReducedMotion } from "@/lib/motion";

type Write = { el: HTMLElement; key: string; value: string };

/**
 * Moteur d'effets au scroll : chaque [data-sd] visible reçoit --p (0 = entre par le bas, 1 = sort par le haut).
 * Seuls les éléments à l'écran sont recalculés (IntersectionObserver), toutes les lectures de layout
 * sont faites avant les écritures de style, et une variable n'est réécrite que si elle change.
 */
export default function ScrollFx() {
  const path = usePathname();
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const root = document.documentElement;
    const hero = document.querySelector<HTMLElement>(".hero");
    const main = document.querySelector("main");
    const live = new Set<HTMLElement>();
    const last = new WeakMap<HTMLElement, string>();
    let ticking = false;
    let raf = 0;

    const tick = () => {
      ticking = false;
      const vh = innerHeight;
      const writes: Write[] = [];
      const push = (el: HTMLElement, key: string, value: string) => {
        if (key === "--p") {
          if (last.get(el) === value) return;
          last.set(el, value);
        } else if (el.style.getPropertyValue(key) === value) return;
        writes.push({ el, key, value });
      };

      if (hero && hero.offsetHeight) {
        push(hero, "--hp", Math.min(1, Math.max(0, scrollY / hero.offsetHeight)).toFixed(3));
      }

      let docHeight = -1;
      live.forEach(el => {
        const r = el.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
        push(el, "--p", p.toFixed(3));
        if (el.dataset.sd === "end") {
          if (docHeight < 0) docHeight = root.scrollHeight;
          const rest = docHeight - (scrollY + vh);
          push(el, "--q", (1 - Math.min(1, Math.max(0, rest / (vh * .9)))).toFixed(3));
        }
        if (el.dataset.sd === "words") {
          const ws = el.querySelectorAll<HTMLElement>(".w");
          const n = ws.length, q = Math.min(1, Math.max(0, (p - .15) / .4));
          ws.forEach((x, i) => {
            const o = Math.min(1, Math.max(.14, q * n - i + .14)).toFixed(2);
            if (x.style.opacity !== o) writes.push({ el: x, key: "opacity", value: o });
          });
        }
      });

      for (const w of writes) {
        if (w.key === "opacity") w.el.style.opacity = w.value;
        else w.el.style.setProperty(w.key, w.value);
      }
    };
    const req = () => {
      if (ticking) return;
      ticking = true;
      raf = requestAnimationFrame(tick);
    };

    // Ne suivre que les éléments proches de l'écran
    const io = new IntersectionObserver(es => {
      es.forEach(e => {
        const el = e.target as HTMLElement;
        if (e.isIntersecting) live.add(el);
        else live.delete(el);
      });
      req();
    }, { rootMargin: "200px 0px" });
    const watch = () => document.querySelectorAll<HTMLElement>("[data-sd]").forEach(el => io.observe(el));
    watch();
    const mo = new MutationObserver(watch);
    if (main) mo.observe(main, { childList: true, subtree: true });

    // Inclinaison 3D des cartes produits au survol (une seule lecture de rect par frame)
    const hover = matchMedia("(hover: hover)").matches;
    let pointing: { v: HTMLElement; x: number; y: number } | null = null;
    let tiltRaf = 0;
    const applyTilt = () => {
      tiltRaf = 0;
      if (!pointing) return;
      const { v, x, y } = pointing;
      pointing = null;
      const r = v.getBoundingClientRect();
      const nx = (x - r.left) / r.width, ny = (y - r.top) / r.height;
      v.style.transform = `perspective(800px) rotateY(${(nx - .5) * 10}deg) rotateX(${(.5 - ny) * 10}deg) translateY(-6px)`;
      v.style.setProperty("--gx", nx * 100 + "%");
      v.style.setProperty("--gy", ny * 100 + "%");
    };
    const move = (e: PointerEvent) => {
      const v = (e.target as Element | null)?.closest?.<HTMLElement>(".card .visual");
      if (!v) return;
      pointing = { v, x: e.clientX, y: e.clientY };
      if (!tiltRaf) tiltRaf = requestAnimationFrame(applyTilt);
    };
    const out = (e: PointerEvent) => {
      const v = (e.target as Element | null)?.closest?.<HTMLElement>(".card .visual");
      if (v && !v.contains(e.relatedTarget as Node | null)) {
        if (pointing?.v === v) pointing = null;
        v.style.transform = "";
      }
    };

    addEventListener("scroll", req, { passive: true });
    addEventListener("resize", req);
    if (hover) {
      document.addEventListener("pointermove", move, { passive: true });
      document.addEventListener("pointerout", out);
    }
    req();
    return () => {
      if (raf) cancelAnimationFrame(raf);
      if (tiltRaf) cancelAnimationFrame(tiltRaf);
      removeEventListener("scroll", req);
      removeEventListener("resize", req);
      if (hover) {
        document.removeEventListener("pointermove", move);
        document.removeEventListener("pointerout", out);
      }
      io.disconnect();
      mo.disconnect();
      live.clear();
    };
  }, [path, reduced]);

  return null;
}
