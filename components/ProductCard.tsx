"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { collectionBySlug, type Product } from "@/lib/data";
import { useStore } from "./Store";

const OFF = [40, 110, 70, 140];
const ROT = [-3, 2.5, -2, 3];

/** Carte produit : les photos défilent seules, un clic ouvre la fiche. */
export default function ProductCard({ p, i = 0, priority = false }: { p: Product; i?: number; priority?: boolean }) {
  const { fmt } = useStore();
  const n = p.images.length;
  const [k, setK] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (n < 2 || paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let t: ReturnType<typeof setInterval>;
    const start = setTimeout(() => { t = setInterval(() => setK(x => (x + 1) % n), 3400); }, (i % 4) * 850);
    return () => { clearTimeout(start); clearInterval(t); };
  }, [n, i, paused]);

  const tagNew = p.tag === "Nouveau" || p.tag === "Disponible";
  return (
    <Link href={`/boutique/${p.slug}`} className="card" data-sd="" style={{ "--off": OFF[i % 4], "--rot": ROT[i % 4] } as React.CSSProperties}
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div className="visual">
        {p.images.map((src, j) => (
          <Image key={src} src={src} alt={j ? "" : p.name} fill sizes="(max-width:960px) 50vw, 300px" priority={priority && j === 0}
            className={`sl${j === k ? " on" : ""}${n === 1 ? " kb" : ""}`} />
        ))}
        {n > 1 && <span className="dots">{p.images.map((_, j) => <i key={j} className={j === k ? "on" : undefined} />)}</span>}
        {p.tag && <span className={`tag${tagNew ? " new" : ""}`}>{p.tag}</span>}
      </div>
      <h3>{p.name}</h3>
      <div className="meta"><span>{collectionBySlug(p.coll)?.name}</span><span className="price">{fmt(p.price)}</span></div>
    </Link>
  );
}
