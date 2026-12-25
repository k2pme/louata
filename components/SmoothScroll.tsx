"use client";

import type Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { useFinePointer, useReducedMotion } from "@/lib/motion";

/** Défilement doux à la molette (souris / pavé tactile). Le tactile garde le défilement natif. */
export default function SmoothScroll() {
  const lenis = useRef<Lenis | null>(null);
  const path = usePathname();
  const reduced = useReducedMotion();
  const finePointer = useFinePointer();

  useEffect(() => {
    if (reduced || !finePointer) return;
    let cancelled = false;
    let mo: MutationObserver | null = null;
    let idleId: number | undefined;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    const init = async () => {
      if (cancelled) return;
      const { default: LenisCtor } = await import("lenis");
      if (cancelled) return;
      const l = new LenisCtor({ lerp: .11, wheelMultiplier: 1, autoRaf: true, anchors: true });
      lenis.current = l;
      // Panier, menu, visionneuse : la page derrière ne défile pas
      const sync = () => (document.body.style.overflow === "hidden" ? l.stop() : l.start());
      sync();
      mo = new MutationObserver(sync);
      mo.observe(document.body, { attributes: true, attributeFilter: ["style"] });
    };

    // Le module Lenis n'est chargé qu'après le premier rendu, et jamais sur mobile / mouvement réduit.
    type IdleWindow = Window & { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void };
    const w = window as IdleWindow;
    if (w.requestIdleCallback) idleId = w.requestIdleCallback(() => void init(), { timeout: 1200 });
    else timeoutId = setTimeout(() => void init(), 500);

    return () => {
      cancelled = true;
      if (idleId !== undefined && w.cancelIdleCallback) w.cancelIdleCallback(idleId);
      if (timeoutId !== undefined) clearTimeout(timeoutId);
      mo?.disconnect();
      lenis.current?.destroy();
      lenis.current = null;
    };
  }, [reduced, finePointer]);

  // Changement de page : repartir du haut sans animation
  useEffect(() => {
    lenis.current?.scrollTo(0, { immediate: true, force: true });
    lenis.current?.resize();
  }, [path]);

  return null;
}
