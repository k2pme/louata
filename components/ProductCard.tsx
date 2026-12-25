"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { collectionBySlug, type Product } from "@/lib/data";
import { useInView, usePageVisible, useReducedMotion, useSlideshow } from "@/lib/motion";
import ProgressiveImage from "./ProgressiveImage";
import { useStore } from "./Store";

const OFF = [40, 110, 70, 140];
const ROT = [-3, 2.5, -2, 3];

/**
 * Carte produit : aucune image n'est chargée avant d'approcher l'écran.
 * À l'approche, la photo active arrive puis la suivante est préchargée en douceur.
 */
export default function ProductCard({ p, i: index = 0, priority = false }: { p: Product; i?: number; priority?: boolean }) {
  const { fmt } = useStore();
  const n = p.images.length;
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  const pageVisible = usePageVisible();
  const [ref, inView, seen] = useInView<HTMLAnchorElement>("80px 0px");
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    if (!inView || reduced) return;
    const t = window.setTimeout(() => setArmed(true), 600);
    return () => window.clearTimeout(t);
  }, [inView, reduced]);

  const showImages = priority || seen;
  const active = armed && inView && pageVisible && !paused && !reduced && n > 1;
  const { i: k, prev } = useSlideshow(n, 3400 + (index % 4) * 850, active);
  const next = armed && !reduced && n > 1 ? (k + 1) % n : null;
  const indices: number[] = [];
  if (showImages) {
    indices.push(k);
    if (prev !== null && prev !== k) indices.push(prev);
    if (next !== null && next !== k && next !== prev && indices.length < 3) indices.push(next);
  }

  const tagNew = p.tag === "Nouveau" || p.tag === "Disponible";
  return (
    <Link ref={ref} href={`/boutique/${p.slug}`} className="card" data-sd=""
      style={{ "--off": OFF[index % 4], "--rot": ROT[index % 4] } as React.CSSProperties}
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div className="visual">
        {indices.map(j => {
          const src = p.images[j];
          const on = j === k;
          const first = j === 0;
          return (
            <ProgressiveImage key={src + j} src={src} alt={on ? p.name : ""} fill
              sizes="(max-width:560px) 46vw, (max-width:960px) 48vw, 280px"
              preload={priority && first} loading={priority && first ? "eager" : undefined}
              fetchPriority={priority && first ? "high" : on ? undefined : "low"}
              className={`sl${on ? " on" : ""}${n === 1 ? " kb" : ""}`} />
          );
        })}
        {!showImages && !priority && (
          <noscript suppressHydrationWarning>
            {/* eslint-disable-next-line @next/next/no-img-element -- image de secours sans JavaScript */}
            <img src={`/_next/image?url=${encodeURIComponent(p.images[0])}&w=640&q=75`} alt={p.name} />
          </noscript>
        )}
        {showImages && n > 1 && <span className="dots">{p.images.map((_, j) => <i key={j} className={j === k ? "on" : undefined} />)}</span>}
        {p.tag && <span className={`tag${tagNew ? " new" : ""}`}>{p.tag}</span>}
      </div>
      <h3>{p.name}</h3>
      <div className="meta"><span>{collectionBySlug(p.coll)?.name}</span><span className="price">{fmt(p.price)}</span></div>
    </Link>
  );
}
