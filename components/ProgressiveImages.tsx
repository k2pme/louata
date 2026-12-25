"use client";

import { useEffect } from "react";

/** Révèle les images progressives dès qu'elles sont chargées (y compris celles ajoutées après navigation). */
export default function ProgressiveImages() {
  useEffect(() => {
    const watched = new WeakMap<HTMLImageElement, string>();

    const markReady = (img: HTMLImageElement) => img.setAttribute("data-pimg-ready", "");

    const watch = (img: HTMLImageElement) => {
      const src = img.getAttribute("src") ?? "";
      if (watched.get(img) === src) return;
      watched.set(img, src);
      img.removeAttribute("data-pimg-ready");
      if (img.complete) {
        requestAnimationFrame(() => markReady(img));
        return;
      }
      const done = () => markReady(img);
      img.addEventListener("load", done, { once: true });
      img.addEventListener("error", done, { once: true });
    };

    const scan = (root: ParentNode) => {
      if (root instanceof HTMLImageElement) {
        if (root.classList.contains("pimg")) watch(root);
        return;
      }
      root.querySelectorAll<HTMLImageElement>("img.pimg").forEach(watch);
    };

    scan(document);

    const mo = new MutationObserver(mutations => {
      for (const m of mutations) {
        if (m.type === "attributes") {
          const el = m.target;
          if (el instanceof HTMLImageElement && el.classList.contains("pimg")) watch(el);
        } else {
          m.addedNodes.forEach(node => {
            if (node instanceof Element) scan(node);
          });
        }
      }
    });
    mo.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["src"],
    });

    return () => mo.disconnect();
  }, []);

  return null;
}
