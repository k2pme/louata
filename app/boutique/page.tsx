import type { Metadata } from "next";
import { Suspense } from "react";
import PageHead from "@/components/PageHead";
import ShopGrid, { ShopFallback } from "@/components/ShopGrid";
import { BRAND, PRODUCTS } from "@/lib/data";
import Info from "@/components/Info";

export const metadata: Metadata = { title: "Boutique", description: `Les créations ${BRAND.name} : prêt-à-porter et sur-mesure, ${BRAND.slogan}` };

export default function Boutique() {
  return (
    <>
      <PageHead compact eyebrow={`${PRODUCTS.length} pièces`} title="Boutique" lead="Prêt-à-porter et pièces sur-mesure, confectionnées à Brazzaville. Cherchez par nom, collection, taille ou prix." />
      <section style={{ paddingTop: "2rem" }}>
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
