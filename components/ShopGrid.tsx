"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { COLLECTIONS, PRODUCTS, type Product } from "@/lib/data";
import ProductCard from "./ProductCard";
import { useStore } from "./Store";
import { useFocusTrap } from "@/lib/useFocusTrap";

/* ---------- Critères ---------- */
const CATS: [string, string][] = [["vetement", "Vêtements"], ["accessoire", "Accessoires"]];
const SIZES = ["S", "M", "L", "XL", "XXL", "Unique"];
const PRICES: [string, string, number, number][] = [
  ["p1", "Moins de", 0, 20000], ["p2", "", 20000, 50000], ["p3", "", 50000, 100000], ["p4", "Plus de", 100000, Infinity],
];
const SORTS: [string, string][] = [["", "Pertinence"], ["prix-asc", "Prix croissant"], ["prix-desc", "Prix décroissant"], ["nom", "Nom A → Z"]];
const SOON = ["Bientôt"];

const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const list = (v: string | null) => (v ? v.split(",").filter(Boolean) : []);

type F = { q: string; cat: string[]; c: string[]; size: string[]; prix: string[]; dispo: boolean; tri: string };

function readParams(sp: URLSearchParams): F {
  return { q: sp.get("q") ?? "", cat: list(sp.get("cat")), c: list(sp.get("c")), size: list(sp.get("taille")), prix: list(sp.get("prix")), dispo: sp.get("dispo") === "1", tri: sp.get("tri") ?? "" };
}

function apply(f: F, except?: keyof F): Product[] {
  const words = norm(f.q).split(/\s+/).filter(Boolean);
  let out = PRODUCTS.filter(p => {
    if (except !== "q" && words.length) {
      const hay = norm([p.name, p.desc, COLLECTIONS.find(c => c.slug === p.coll)?.name, p.cat === "vetement" ? "vêtement" : "accessoire", p.tag].join(" "));
      if (!words.every(w => hay.includes(w))) return false;
    }
    if (except !== "cat" && f.cat.length && !f.cat.includes(p.cat)) return false;
    if (except !== "c" && f.c.length && !f.c.includes(p.coll)) return false;
    if (except !== "size" && f.size.length && !p.sizes.some(s => f.size.includes(s))) return false;
    if (except !== "prix" && f.prix.length && !f.prix.some(k => { const r = PRICES.find(x => x[0] === k)!; return p.price >= r[2] && p.price < r[3]; })) return false;
    if (except !== "dispo" && f.dispo && p.tag && SOON.includes(p.tag)) return false;
    return true;
  });
  if (f.tri === "prix-asc") out = [...out].sort((a, b) => a.price - b.price);
  if (f.tri === "prix-desc") out = [...out].sort((a, b) => b.price - a.price);
  if (f.tri === "nom") out = [...out].sort((a, b) => a.name.localeCompare(b.name, "fr"));
  return out;
}

/* ---------- Grille ---------- */
export function Grid({ items = PRODUCTS }: { items?: Product[] }) {
  return (
    <div className="grid">
      {items.map((p, i) => <ProductCard key={p.slug} p={p} i={i} priority={i < 3} />)}
    </div>
  );
}

/** Rendu serveur (avant lecture de l'URL) : la même mise en page, sans filtre. */
export function ShopFallback() {
  return (
    <div className="shop">
      <aside className="side" aria-label="Recherche et filtres"><div className="search"><input type="search" placeholder="Rechercher…" aria-label="Rechercher" disabled /></div></aside>
      <div><div className="shop-bar"><p className="count">{PRODUCTS.length} pièces</p></div><Grid /></div>
    </div>
  );
}

function Check({ on, label, n, onClick }: { on: boolean; label: string; n: number; onClick: () => void }) {
  return (
  <label className={`opt${n === 0 && !on ? " off" : ""}`}>
    <input type="checkbox" checked={on} onChange={onClick} disabled={n === 0 && !on} />
    <span className="box" aria-hidden="true" />
    <span className="ol">{label}</span><small>{n}</small>
  </label>
  );
}

/* ---------- Boutique : recherche + filtres avancés, état dans l'URL (partageable) ---------- */
export default function ShopGrid() {
  const sp = useSearchParams(), router = useRouter(), path = usePathname();
  const { fmt } = useStore();
  const f = useMemo(() => readParams(new URLSearchParams(sp.toString())), [sp]);
  const [q, setQ] = useState(f.q);
  const [open, setOpen] = useState(false);
  const sideRef = useRef<HTMLElement>(null);
  useFocusTrap(sideRef, open);

  const push = (n: Partial<F>) => {
    const m = { ...f, ...n };
    const u = new URLSearchParams();
    if (m.q.trim()) u.set("q", m.q.trim());
    if (m.cat.length) u.set("cat", m.cat.join(","));
    if (m.c.length) u.set("c", m.c.join(","));
    if (m.size.length) u.set("taille", m.size.join(","));
    if (m.prix.length) u.set("prix", m.prix.join(","));
    if (m.dispo) u.set("dispo", "1");
    if (m.tri) u.set("tri", m.tri);
    const s = u.toString().replace(/%2C/g, ",");
    router.replace(s ? `${path}?${s}` : path, { scroll: false });
  };
  const toggle = (k: "cat" | "c" | "size" | "prix", v: string) => push({ [k]: f[k].includes(v) ? f[k].filter(x => x !== v) : [...f[k], v] });

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", k);
    return () => { document.body.style.overflow = ""; removeEventListener("keydown", k); };
  }, [open]);

  // Recherche : on attend la fin de la frappe avant de mettre l'URL à jour
  useEffect(() => {
    if (q === f.q) return;
    const t = setTimeout(() => push({ q }), 220);
    return () => clearTimeout(t);
  });

  const items = apply(f);
  // Compteurs : combien de pièces si l'on coche cette option (en gardant les autres filtres)
  const countFor = (k: keyof F, test: (p: Product) => boolean) => apply(f, k).filter(test).length;
  const priceLabel = ([, pre, a, b]: (typeof PRICES)[number]) => pre === "Moins de" ? `Moins de ${fmt(b)}` : pre === "Plus de" ? `Plus de ${fmt(a)}` : `${fmt(a)} – ${fmt(b)}`;

  const active: [string, () => void][] = [
    ...(f.q ? [[`« ${f.q} »`, () => { setQ(""); push({ q: "" }); }] as [string, () => void]] : []),
    ...f.cat.map(v => [CATS.find(x => x[0] === v)?.[1] ?? v, () => toggle("cat", v)] as [string, () => void]),
    ...f.c.map(v => [COLLECTIONS.find(x => x.slug === v)?.name ?? v, () => toggle("c", v)] as [string, () => void]),
    ...f.size.map(v => [`Taille ${v}`, () => toggle("size", v)] as [string, () => void]),
    ...f.prix.map(v => [priceLabel(PRICES.find(x => x[0] === v)!), () => toggle("prix", v)] as [string, () => void]),
    ...(f.dispo ? [["Disponible maintenant", () => push({ dispo: false })] as [string, () => void]] : []),
  ];
  const reset = () => { setQ(""); router.replace(path, { scroll: false }); };


  return (
    <div className="shop">
      <aside ref={sideRef} tabIndex={-1} className={`side${open ? " on" : ""}`} aria-label="Recherche et filtres" data-lenis-prevent>
        <div className="side-head"><b>Filtres</b><button className="x" onClick={() => setOpen(false)} aria-label="Fermer les filtres">×</button></div>

        <div className="search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          <input type="search" value={q} onChange={e => setQ(e.target.value)} placeholder="Rechercher…" aria-label="Rechercher une pièce" />
          {q && <button onClick={() => { setQ(""); push({ q: "" }); }} aria-label="Effacer la recherche">×</button>}
        </div>

        <label className="switch">
          <input type="checkbox" checked={f.dispo} onChange={() => push({ dispo: !f.dispo })} />
          <span className="track" aria-hidden="true" /> Disponible maintenant
        </label>

        <details className="fgroup" open>
          <summary>Catégorie</summary>
          {CATS.map(([v, l]) => <Check key={v} on={f.cat.includes(v)} label={l} n={countFor("cat", p => p.cat === v)} onClick={() => toggle("cat", v)} />)}
        </details>

        <details className="fgroup" open>
          <summary>Collection</summary>
          {COLLECTIONS.map(c => <Check key={c.slug} on={f.c.includes(c.slug)} label={c.name} n={countFor("c", p => p.coll === c.slug)} onClick={() => toggle("c", c.slug)} />)}
        </details>

        <details className="fgroup" open={f.prix.length > 0 || undefined}>
          <summary>Prix{f.prix.length ? <em>{f.prix.length}</em> : null}</summary>
          {PRICES.map(r => <Check key={r[0]} on={f.prix.includes(r[0])} label={priceLabel(r)} n={countFor("prix", p => p.price >= r[2] && p.price < r[3])} onClick={() => toggle("prix", r[0])} />)}
        </details>

        <details className="fgroup" open={f.size.length > 0 || undefined}>
          <summary>Taille{f.size.length ? <em>{f.size.length}</em> : null}</summary>
          <div className="size-chips">
            {SIZES.map(s => {
              const n = countFor("size", p => p.sizes.includes(s)), on = f.size.includes(s);
              return <button key={s} aria-pressed={on} disabled={!n && !on} onClick={() => toggle("size", s)}>{s}</button>;
            })}
          </div>
        </details>

        {active.length > 0 && <button className="btn btn-line full" onClick={reset}>Tout effacer</button>}
        <button className="btn btn-dark full side-apply" onClick={() => setOpen(false)}>Voir {items.length} pièce{items.length > 1 ? "s" : ""}</button>
      </aside>
      <div className={`side-veil${open ? " on" : ""}`} onClick={() => setOpen(false)} />

      <div>
        <div className="shop-bar">
          <button className="btn btn-line filter-btn" onClick={() => setOpen(true)}>
            Filtres{active.length ? ` (${active.length})` : ""}
          </button>
          <p className="count" aria-live="polite">{items.length} pièce{items.length > 1 ? "s" : ""}</p>
          <label className="sort">Trier
            <select value={f.tri} onChange={e => push({ tri: e.target.value })}>{SORTS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
          </label>
        </div>
        {active.length > 0 && (
          <div className="pills">
            {active.map(([l, rm]) => <button key={l} onClick={rm} aria-label={`Retirer le filtre ${l}`}>{l} <span aria-hidden="true">×</span></button>)}
            <button className="clear" onClick={reset}>Tout effacer</button>
          </div>
        )}
        {items.length ? <Grid items={items} /> : (
          <div className="no-res">
            <p>Aucune pièce ne correspond à votre recherche.</p>
            <button className="btn btn-dark" onClick={reset}>Effacer les filtres</button>
          </div>
        )}
      </div>
    </div>
  );
}
