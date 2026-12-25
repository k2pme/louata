"use client";

import { useCallback, useRef, useState } from "react";
import { flyToCart } from "@/lib/flyToCart";
import { WA_LINK, collectionBySlug, type Product } from "@/lib/data";
import Lightbox from "./Lightbox";
import ProgressiveImage from "./ProgressiveImage";
import { useStore } from "./Store";

export default function ProductView({ p }: { p: Product }) {
  const { fmt, add, toast } = useStore();
  const mainRef = useRef<HTMLButtonElement>(null);
  const [k, setK] = useState(0);
  const [zoom, setZoom] = useState<number | null>(null);
  const [size, setSize] = useState<string | null>(p.sizes.length === 1 ? p.sizes[0] : null);
  const [qty, setQty] = useState(1);
  const [err, setErr] = useState(false);
  const close = useCallback(() => setZoom(null), []);
  const coll = collectionBySlug(p.coll)?.name ?? "";
  const scene = p.sizes[0] === "Sur mesure";

  const addToCart = () => {
    if (!size) { setErr(true); return; }
    const from = mainRef.current!.getBoundingClientRect();
    flyToCart(p.images[k], from, () => { add(p.slug, size, qty); toast(`${p.name} ajouté au panier`); });
  };
  const wa = `${WA_LINK}?text=${encodeURIComponent(`Bonjour LOUATA, je suis intéressé(e) par : ${p.name}${size ? ` (taille ${size})` : ""}.`)}`;

  return (
    <div className="pd-grid">
      <div className={`pd-gal${p.images.length > 1 ? "" : " single"}`}>
        {p.images.length > 1 && (
          <div className="pd-thumbs" role="tablist" aria-label="Photos">
            {p.images.map((src, i) => (
              <button key={src} role="tab" aria-selected={i === k} aria-current={i === k} onClick={() => setK(i)} aria-label={`Photo ${i + 1}`}>
                <ProgressiveImage src={src} alt="" fill sizes="76px" />
              </button>
            ))}
          </div>
        )}
        <button ref={mainRef} className="pd-main" onClick={() => setZoom(k)} aria-label="Agrandir la photo">
          {p.images.map((src, i) => <ProgressiveImage key={src} src={src} alt={i ? "" : p.name} fill preload={i === 0} loading={i === 0 ? "eager" : undefined} fetchPriority={i === 0 ? "high" : undefined} sizes="(max-width:960px) 100vw, 560px" className={i === k ? "on" : undefined} />)}
          <span className="zoom">Agrandir ⤢</span>
        </button>
      </div>

      <div className="pd-info">
        <p className="eyebrow">{coll} · {p.cat === "vetement" ? "Vêtement" : "Accessoire"}</p>
        <h1>{p.name}</h1>
        <p className="pd-price">{fmt(p.price)}{scene && <small style={{ fontSize: ".8rem", color: "var(--muted)", fontWeight: 500 }}> · à partir de</small>}</p>
        <p className="pd-desc">{p.desc}</p>
        {p.sizes.length > 1 && (
          <div>
            <p className="label" style={{ marginBottom: ".5rem" }}>Taille</p>
            <div className="sizes">{p.sizes.map(s => <button key={s} aria-pressed={s === size} onClick={() => { setSize(s); setErr(false); }}>{s}</button>)}</div>
            {err && <p className="err" role="alert">Choisissez une taille.</p>}
          </div>
        )}
        {!scene && (
          <div>
            <p className="label" style={{ marginBottom: ".5rem" }}>Quantité</p>
            <div className="qty">
              <button onClick={() => setQty(q => Math.max(1, q - 1))} aria-label="Moins">−</button>
              <span>{qty}</span>
              <button onClick={() => setQty(q => Math.min(10, q + 1))} aria-label="Plus">+</button>
            </div>
          </div>
        )}
        <div className="pd-actions">
          {scene
            ? <a className="btn btn-dark full" href={wa} target="_blank" rel="noopener">Demander un devis sur WhatsApp</a>
            : <button className="btn btn-dark full" onClick={addToCart}>Ajouter au panier — {fmt(p.price * qty)}</button>}
          {!scene && <a className="btn pd-wa" href={wa} target="_blank" rel="noopener">Une question ? WhatsApp</a>}
        </div>
        <div className="acc">
          <details open><summary>Détails</summary><ul>{p.details.map(d => <li key={d}>{d}</li>)}</ul></details>
          <details><summary>Livraison et paiement</summary><p>Retrait à l&apos;atelier (Poto-Poto / Marché Total Bacongo) ou livraison à Brazzaville. Paiement Mobile Money ou à la réception. Autres villes sur demande.</p></details>
          <details><summary>Entretien</summary><p>Lavage doux recommandé. Repassage à température adaptée au tissu. Pour les pièces délicates, confiez-les à un pressing.</p></details>
        </div>
        <p className="pd-note">Visuel officiel LOUATA. Prix indicatif (maquette).</p>
      </div>
      <Lightbox items={p.images.map(src => ({ type: "img" as const, src, caption: p.name }))} index={zoom} onClose={close} />
    </div>
  );
}
