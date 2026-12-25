"use client";

import { useEffect, useReducer, useRef, useState, useSyncExternalStore, type RefObject } from "react";

const subscribeMedia = (query: string) => (cb: () => void) => {
  const m = window.matchMedia(query);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};

/** Media query réactive, sans décalage d'hydratation (snapshot serveur = false). */
export function useMediaQuery(query: string) {
  return useSyncExternalStore(
    subscribeMedia(query),
    () => window.matchMedia(query).matches,
    () => false,
  );
}

export const useReducedMotion = () => useMediaQuery("(prefers-reduced-motion: reduce)");

export const useFinePointer = () => useMediaQuery("(hover: hover) and (pointer: fine)");

const subscribeVisibility = (cb: () => void) => {
  document.addEventListener("visibilitychange", cb);
  return () => document.removeEventListener("visibilitychange", cb);
};

/** false quand l'onglet est masqué (les minuteurs peuvent alors être mis en pause). */
export function usePageVisible() {
  return useSyncExternalStore(
    subscribeVisibility,
    () => !document.hidden,
    () => true,
  );
}

/** Observe un élément et indique s'il approche / traverse la fenêtre (+ s'il l'a déjà approchée). */
export function useInView<T extends Element>(rootMargin = "160px 0px"): [RefObject<T | null>, boolean, boolean] {
  const ref = useRef<T>(null);
  const [state, setState] = useState({ inView: false, seen: false });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      const t = window.setTimeout(() => setState({ inView: true, seen: true }), 0);
      return () => window.clearTimeout(t);
    }
    const io = new IntersectionObserver(([entry]) => {
      const visible = entry.isIntersecting;
      setState(s => {
        const seen = s.seen || visible;
        return s.inView === visible && s.seen === seen ? s : { inView: visible, seen };
      });
    }, { rootMargin });
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin]);

  return [ref, state.inView, state.seen];
}

type SlideState = { i: number; prev: number | null };
type SlideAction = { type: "next"; length: number } | { type: "clearPrev" };

function slideReducer(state: SlideState, action: SlideAction): SlideState {
  if (action.type === "next") return { i: (state.i + 1) % action.length, prev: state.i };
  return state.prev === null ? state : { ...state, prev: null };
}

/** Carrousel pausé hors écran / onglet masqué / mouvement réduit. Garde l'index précédent le temps du fondu. */
export function useSlideshow(length: number, delay: number, active: boolean) {
  const [state, dispatch] = useReducer(slideReducer, { i: 0, prev: null });

  useEffect(() => {
    if (!active || length < 2) return;
    const t = window.setTimeout(() => dispatch({ type: "next", length }), delay);
    return () => window.clearTimeout(t);
  }, [state.i, length, delay, active]);

  useEffect(() => {
    if (state.prev === null) return;
    const t = window.setTimeout(() => dispatch({ type: "clearPrev" }), 1200);
    return () => window.clearTimeout(t);
  }, [state.prev, state.i]);

  return state;
}
