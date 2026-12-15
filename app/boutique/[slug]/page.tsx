import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import ProductView from "@/components/ProductView";
import { BRAND, PRODUCTS, collectionBySlug, completeTheLook, productBySlug, similarProducts } from "@/lib/data";

export function generateStaticParams() {
  return PRODUCTS.map(p => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/boutique/[slug]">): Promise<Metadata> {
  const p = productBySlug((await params).slug);
  if (!p) return {};
  return { title: p.name, description: p.desc, openGraph: { title: `${p.name} — ${BRAND.name}`, description: p.desc, images: [p.images[0]] } };
}

export default async function ProductPage({ params }: PageProps<"/boutique/[slug]">) {
  const p = productBySlug((await params).slug);
  if (!p) notFound();
  const coll = collectionBySlug(p.coll);
  const i = PRODUCTS.indexOf(p);
  const prev = PRODUCTS[(i - 1 + PRODUCTS.length) % PRODUCTS.length], next = PRODUCTS[(i + 1) % PRODUCTS.length];
  const similar = similarProducts(p), look = completeTheLook(p);
  const jsonLd = { "@context": "https://schema.org", "@type": "Product", name: p.name, description: p.desc, image: p.images, brand: { "@type": "Brand", name: BRAND.name },
    offers: { "@type": "Offer", price: p.price, priceCurrency: "XAF", availability: "https://schema.org/InStock" } };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <section className="pd">
        <div className="wrap">
          <nav className="crumbs" aria-label="Fil d'Ariane">
            <Link href="/">Accueil</Link><span>/</span><Link href="/boutique">Boutique</Link><span>/</span>
            {coll && <><Link href={`/boutique?c=${coll.slug}`}>{coll.name}</Link><span>/</span></>}
            <span aria-current="page">{p.name}</span>
          </nav>
          <ProductView p={p} />
          <nav className="pd-nav" aria-label="Pièces voisines">
            <Link href={`/boutique/${prev.slug}`}><small>← Pièce précédente</small><b>{prev.name}</b></Link>
            <Link href={`/boutique/${next.slug}`}><small>Pièce suivante →</small><b>{next.name}</b></Link>
          </nav>
        </div>
      </section>

      <section className="related">
        <div className="wrap">
          <div className="sec-head" data-sd="">
            <div><p className="eyebrow">{coll?.name}</p><h2>Articles similaires</h2></div>
            {coll && <Link href={`/boutique?c=${coll.slug}`} className="more">Toute la collection →</Link>}
          </div>
          <div className="grid">{similar.map((x, k) => <ProductCard key={x.slug} p={x} i={k} />)}</div>
        </div>
      </section>

      <section className="related">
        <div className="wrap">
          <div className="sec-head" data-sd="">
            <div><p className="eyebrow">Pour compléter</p><h2>{p.cat === "vetement" ? "Les accessoires qui vont avec" : "Les pièces à porter avec"}</h2></div>
            <Link href="/boutique" className="more">Toute la boutique →</Link>
          </div>
          <div className="grid">{look.map((x, k) => <ProductCard key={x.slug} p={x} i={k} />)}</div>
        </div>
      </section>
    </>
  );
}
