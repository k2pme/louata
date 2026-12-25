"use client";

import { useEffect } from "react";

let locks = 0;
let previousOverflow = "";

/** Verrouille le défilement du body tant que `locked` est vrai, sans conflit entre panneaux. */
export function useScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;
    if (locks === 0) {
      previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
    }
    locks += 1;
    return () => {
      locks = Math.max(0, locks - 1);
      if (locks === 0) document.body.style.overflow = previousOverflow;
    };
  }, [locked]);
}
