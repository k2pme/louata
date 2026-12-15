"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/** Défilement doux à la molette (souris / pavé tactile). Le tactile garde le défilement natif. */
export default function SmoothScroll() {
  const lenis = useRef<Lenis | null>(null);
  const path = usePathname();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const l = new Lenis({ lerp: .11, wheelMultiplier: 1, autoRaf: true, anchors: true });
    lenis.current = l;
    // Panier, menu, visionneuse : la page derrière ne défile pas
    const sync = () => (document.body.style.overflow === "hidden" ? l.stop() : l.start());
    const mo = new MutationObserver(sync);
    mo.observe(document.body, { attributes: true, attributeFilter: ["style"] });
    return () => { mo.disconnect(); l.destroy(); lenis.current = null; };
  }, []);

  // Changement de page : repartir du haut sans animation
  useEffect(() => { lenis.current?.scrollTo(0, { immediate: true, force: true }); lenis.current?.resize(); }, [path]);

  return null;
}
