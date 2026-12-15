import type { Metadata } from "next";
import Link from "next/link";
import Checkout from "@/components/Checkout";

export const metadata: Metadata = { title: "Commande" };

export default function Commande() {
  return (
    <section className="co">
      <div className="wrap">
        <nav className="crumbs" aria-label="Fil d'Ariane"><Link href="/">Accueil</Link><span>/</span><Link href="/boutique">Boutique</Link><span>/</span><span aria-current="page">Commande</span></nav>
        <h1 className="h-co" style={{ fontFamily: "var(--serif)", fontWeight: 600, fontSize: "clamp(2.2rem,4vw,3.2rem)", marginBottom: "2rem" }}>Finaliser la commande</h1>
        <Checkout />
      </div>
    </section>
  );
}
