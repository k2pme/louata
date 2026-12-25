"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { SHIPPING, WA_LINK, productBySlug, type Zone } from "@/lib/data";
import NkIcon from "./NkIcon";
import ProgressiveImage from "./ProgressiveImage";
import { useStore } from "./Store";

type Pay = "momo" | "airtel" | "cod";
const PAY_LABEL: Record<Pay, string> = { momo: "MTN Mobile Money", airtel: "Airtel Money", cod: "Paiement à la livraison / retrait" };

export default function Checkout() {
  const { cart, fmt, subtotal, clear } = useStore();
  const [f, setF] = useState({ name: "", phone: "", zone: "bzv" as Zone, address: "", pay: "momo" as Pay });
  const [err, setErr] = useState(false);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState<{ ref: string; first: string; pay: Pay; msg: string } | null>(null);
  const nameRef = useRef<HTMLInputElement>(null), phoneRef = useRef<HTMLInputElement>(null), addressRef = useRef<HTMLInputElement>(null);
  const doneTitleRef = useRef<HTMLHeadingElement>(null), timer = useRef<number | null>(null);

  useEffect(() => () => { if (timer.current) window.clearTimeout(timer.current); }, []);
  useEffect(() => { if (done) doneTitleRef.current?.focus({ preventScroll: true }); }, [done]);

  const ship = SHIPPING[f.zone].fee, total = subtotal + ship;
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF(x => ({ ...x, [k]: e.target.value }));

  if (done) return (
    <div className="co-grid"><div className="ok">
      <NkIcon size={44} />
      <p className="eyebrow">Commande {done.ref}</p>
      <h3 ref={doneTitleRef} tabIndex={-1}>Merci, {done.first} !</h3>
      <p style={{ maxWidth: "30rem", color: "var(--ink-2)" }}>
        {done.pay === "cod" ? "Nous vous confirmons la livraison/le retrait par WhatsApp." : "Envoyez le récapitulatif sur WhatsApp pour confirmer le paiement Mobile Money."}
      </p>
      <a className="btn btn-dark" target="_blank" rel="noopener" href={`${WA_LINK}?text=${encodeURIComponent(done.msg)}`}>Envoyer le récapitulatif sur WhatsApp</a>
      <Link className="btn btn-line" href="/boutique">Retour à la boutique</Link>
      <p style={{ fontSize: ".75rem", color: "var(--muted)" }}>Maquette : aucune commande réelle n&apos;a été enregistrée.</p>
    </div></div>
  );

  if (!cart.length) return (
    <div className="co-empty">
      <NkIcon size={40} />
      <h2>Votre panier est vide</h2>
      <p style={{ color: "var(--muted)" }}>Choisissez une pièce pour passer commande.</p>
      <Link href="/boutique" className="btn btn-dark">Voir la boutique →</Link>
    </div>
  );

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    if (!f.name.trim()) { setErr(true); nameRef.current?.focus(); return; }
    if (f.phone.replace(/\D/g, "").length < 8) { setErr(true); phoneRef.current?.focus(); return; }
    if (!f.address.trim()) { setErr(true); addressRef.current?.focus(); return; }
    setErr(false);
    setSending(true);
    const ref = "LO-" + Date.now().toString(36).toUpperCase().slice(-6);
    const msg = `Bonjour LOUATA, commande ${ref}\n` + cart.map(l => `- ${l.qty} × ${productBySlug(l.slug)?.name} (${l.size})`).join("\n")
      + `\nLivraison : ${SHIPPING[f.zone].label}, ${f.address}\nPaiement : ${PAY_LABEL[f.pay]}\nTotal : ${fmt(total)}\nNom : ${f.name}\nTéléphone : ${f.phone}`;
    timer.current = window.setTimeout(() => {
      setDone({ ref, first: f.name.trim().split(" ")[0], pay: f.pay, msg });
      clear();
      setSending(false);
      window.scrollTo({ top: 0 });
    }, 650);
  };

  const opt = (v: Pay, sub: string) => (
    <label key={v}><input type="radio" name="pay" value={v} checked={f.pay === v} onChange={() => setF(x => ({ ...x, pay: v }))} /><span>{PAY_LABEL[v]}<small>{sub}</small></span></label>
  );

  return (
    <div className="co-grid">
      <form className="form" onSubmit={submit} noValidate aria-busy={sending}>
        <h3>Vos informations</h3>
        <div className="two">
          <div><label className="label" htmlFor="f-name">Nom complet</label><input ref={nameRef} id="f-name" autoComplete="name" value={f.name} onChange={set("name")} required /></div>
          <div><label className="label" htmlFor="f-phone">Téléphone / WhatsApp</label><input ref={phoneRef} id="f-phone" type="tel" autoComplete="tel" placeholder="+242 06 …" value={f.phone} onChange={set("phone")} required /></div>
        </div>
        <div className="two">
          <div><label className="label" htmlFor="f-zone">Livraison / retrait</label>
            <select id="f-zone" value={f.zone} onChange={set("zone")}>
              {(Object.keys(SHIPPING) as Zone[]).map(k => <option key={k} value={k}>{SHIPPING[k].label} — {fmt(SHIPPING[k].fee)}</option>)}
            </select></div>
          <div><label className="label" htmlFor="f-address">Adresse / quartier</label><input ref={addressRef} id="f-address" autoComplete="street-address" value={f.address} onChange={set("address")} required /></div>
        </div>
        <div><p className="label" style={{ marginBottom: ".5rem" }}>Paiement</p>
          <div className="pay">
            {opt("momo", "Confirmation sur votre téléphone")}
            {opt("airtel", "Confirmation sur votre téléphone")}
            {opt("cod", "En espèces, à la réception ou au retrait")}
          </div>
        </div>
        {err && <p className="err" role="alert">Merci de remplir le nom, le téléphone et l&apos;adresse.</p>}
        <button className="btn btn-dark full" type="submit" disabled={sending}>{sending ? "Validation en cours…" : `Valider la commande — ${fmt(total)}`}</button>
        <p style={{ fontSize: ".75rem", color: "var(--muted)" }}>Maquette : aucune commande ni aucun paiement réel n&apos;est effectué.</p>
      </form>
      <aside className="recap">
        <h4>Récapitulatif</h4>
        {cart.map(l => {
          const p = productBySlug(l.slug); if (!p) return null;
          return (
            <div className="line" key={l.slug + l.size}>
              <div className="th"><ProgressiveImage src={p.images[0]} alt="" fill sizes="52px" /></div>
              <div><h4>{p.name}</h4><small>{l.qty} × taille {l.size}</small></div>
              <span>{fmt(p.price * l.qty)}</span>
            </div>
          );
        })}
        <div className="row" style={{ marginTop: ".6rem" }}><span>Sous-total</span><span>{fmt(subtotal)}</span></div>
        <div className="row"><span>Livraison {SHIPPING[f.zone].label}</span><span>{fmt(ship)}</span></div>
        <div className="row total"><span>Total</span><span>{fmt(total)}</span></div>
      </aside>
    </div>
  );
}
