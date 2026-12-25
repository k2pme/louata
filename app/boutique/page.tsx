import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import PageHead from "@/components/PageHead";
import ShopGrid, { ShopFallback } from "@/components/ShopGrid";
import { BRAND, PRODUCTS } from "@/lib/data";
import Info from "@/components/Info";

export const metadata: Metadata = { title: "Boutique", description: `Les articles à vendre ${BRAND.name} : prêt-à-porter et accessoires. ${BRAND.slogan}` };

export default function Boutique() {
  return (
    <>
      <PageHead compact eyebrow={`${PRODUCTS.length} pièces`} title="Boutique" lead="Prêt-à-porter et accessoires à vendre, confectionnés à Brazzaville. Cherchez par nom, collection, taille ou prix." />
      <section className="atelier-note">
        <div className="wrap atelier-note-in">
          <div>
            <p className="eyebrow">Services de l&apos;atelier — hors boutique</p>
            <h2>Sur-mesure, cérémonie & retouches</h2>
            <p>La boutique présente uniquement les pièces disponibles à la vente. Pour une tenue sur-mesure, une création de cérémonie ou une retouche, rendez-vous sur la page dédiée à l&apos;atelier.</p>
          </div>
          <Link href="/sur-mesure" className="btn btn-dark">Découvrir les services →</Link>
        </div>
      </section>
      <section style={{ paddingTop: "2.5rem" }}>
        <div className="wrap">
          <Suspense fallback={<ShopFallback />}>
            <ShopGrid />
          </Suspense>
        </div>
      </section>
      <Info />
    </>
  );
}
