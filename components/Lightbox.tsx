"use client";

import { useEffect, useRef, useState } from "react";
import { useFocusTrap } from "@/lib/useFocusTrap";

export type LbItem = { type: "img" | "video"; src: string; poster?: string; caption: string };

/** Visionneuse plein écran (photos et vidéos), clavier et balayage. */
export default function Lightbox({ items, index, onClose }: { items: LbItem[]; index: number | null; onClose: () => void }) {
  const [i, setI] = useState(index ?? 0);
  const [prevIndex, setPrevIndex] = useState(index);
  const tx = useRef(0);
  const boxRef = useRef<HTMLDivElement>(null);
  const open = index !== null && items.length > 0;
  useFocusTrap(boxRef, open);
  if (index !== prevIndex) { setPrevIndex(index); if (index !== null) setI(index); }
  const go = (d: number) => setI(x => (x + d + items.length) % items.length);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setI(x => (x + 1) % items.length);
      if (e.key === "ArrowLeft") setI(x => (x - 1 + items.length) % items.length);
    };
    addEventListener("keydown", k);
    return () => { removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [open, items.length, onClose]);

  const it = items[i];
  return (
    <div ref={boxRef} tabIndex={-1} className={`lightbox${open ? " on" : ""}`} role="dialog" aria-modal="true" aria-label="Média en grand" aria-hidden={!open}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
      onTouchStart={e => { tx.current = e.touches[0].clientX; }}
      onTouchEnd={e => { const d = e.changedTouches[0].clientX - tx.current; if (Math.abs(d) > 50) go(d < 0 ? 1 : -1); }}>
      <button className="lb-x" onClick={onClose} aria-label="Fermer">×</button>
      <button className="lb-nav prev" onClick={() => go(-1)} aria-label="Précédent">‹</button>
      <figure>
        {open && it && (it.type === "video"
          ? <video key={it.src} src={it.src} poster={it.poster} controls playsInline muted loop autoPlay />
          // eslint-disable-next-line @next/next/no-img-element
          : <img key={it.src} src={it.src} alt={it.caption} />)}
        {open && it && <figcaption>{it.caption} — {i + 1} / {items.length}</figcaption>}
      </figure>
      <button className="lb-nav next" onClick={() => go(1)} aria-label="Suivant">›</button>
    </div>
  );
}
