"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { productBySlug } from "@/lib/data";
import ProgressiveImage from "./ProgressiveImage";
import { useStore } from "./Store";
import { useFocusTrap } from "@/lib/useFocusTrap";
import { useScrollLock } from "@/lib/useScrollLock";

export default function CartDrawer() {
  const { cart, cartOpen, setCartOpen, setQty, remove, fmt, subtotal } = useStore();
  const close = () => setCartOpen(false);
  const drawerRef = useRef<HTMLElement>(null);
  useFocusTrap(drawerRef, cartOpen);

  useScrollLock(cartOpen);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && setCartOpen(false);
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [setCartOpen]);

  return (
    <>
      <div className={`overlay${cartOpen ? " on" : ""}`} onClick={close} />
      <aside ref={drawerRef} tabIndex={-1} className={`drawer${cartOpen ? " on" : ""}`} aria-label="Panier" aria-hidden={!cartOpen}>
        <div className="d-head"><h3>Votre panier</h3><button className="x" onClick={close} aria-label="Fermer">×</button></div>
        <div className="d-body" data-lenis-prevent>
          {!cart.length ? (
            <div className="empty">
              <p>Votre panier est vide.</p>
              <Link href="/boutique" className="btn btn-line" style={{ marginTop: "1rem" }} onClick={close}>Voir la boutique</Link>
            </div>
          ) : cart.map((l, i) => {
            const p = productBySlug(l.slug);
            if (!p) return null;
            return (
              <div className="line" key={l.slug + l.size}>
                <div className="th"><ProgressiveImage src={p.images[0]} alt="" fill sizes="64px" /></div>
                <div>
                  <h4><Link href={`/boutique/${p.slug}`} onClick={close}>{p.name}</Link></h4>
                  <small>Taille : {l.size}</small>
                  <div className="qty">
                    <button onClick={() => setQty(i, l.qty - 1)} aria-label="Moins">−</button>
                    <span>{l.qty}</span>
                    <button onClick={() => setQty(i, l.qty + 1)} aria-label="Plus">+</button>
                  </div>
                  <button className="rm" onClick={() => remove(i)}>Retirer</button>
                </div>
                <span className="price">{fmt(p.price * l.qty)}</span>
              </div>
            );
          })}
        </div>
        {cart.length > 0 && (
          <div className="d-foot">
            <div className="row"><span>Sous-total</span><span>{fmt(subtotal)}</span></div>
            <div className="row" style={{ color: "var(--muted)", fontSize: ".82rem" }}><span>Livraison calculée à l&apos;étape suivante</span></div>
            <Link href="/commande" className="btn btn-dark full" onClick={close}>Commander →</Link>
          </div>
        )}
      </aside>
    </>
  );
}
