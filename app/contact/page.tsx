import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import { BRAND, WA_LINK } from "@/lib/data";

export const metadata: Metadata = { title: "Contact", description: `Contacter ${BRAND.name} à Brazzaville : WhatsApp, Instagram, atelier.` };

export default function Contact() {
  return (
    <>
      <PageHead eyebrow="Nous écrire" title="Contact" lead="Une question, une commande, un projet sur-mesure ? Écrivez-nous, on vous répond rapidement." />
      <section>
        <div className="wrap" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: "1.2rem" }}>
          <div className="pillar rise" data-sd="">
            <p className="eyebrow">WhatsApp (commande)</p>
            <h3 style={{ marginTop: ".5rem" }}>{BRAND.phone}</h3>
            <p style={{ marginTop: ".5rem", color: "var(--muted)" }}>Le moyen le plus rapide pour commander ou demander un devis.</p>
            <a className="btn btn-dark" style={{ marginTop: "1rem" }} href={WA_LINK} target="_blank" rel="noopener">Écrire sur WhatsApp</a>
          </div>
          <div className="pillar rise" data-sd="">
            <p className="eyebrow">Instagram</p>
            <h3 style={{ marginTop: ".5rem" }}>{BRAND.instagramHandle}</h3>
            <p style={{ marginTop: ".5rem", color: "var(--muted)" }}>Découvrez les nouveautés et les coulisses de l&apos;atelier.</p>
            <a className="btn btn-line" style={{ marginTop: "1rem" }} href={BRAND.instagram} target="_blank" rel="noopener">Voir Instagram</a>
          </div>
          <div className="pillar rise" data-sd="">
            <p className="eyebrow">Facebook</p>
            <h3 style={{ marginTop: ".5rem" }}>Louata</h3>
            <p style={{ marginTop: ".5rem", color: "var(--muted)" }}>Retrouvez aussi les publications et actualités sur notre page Facebook.</p>
            <a className="btn btn-line" style={{ marginTop: "1rem" }} href={BRAND.facebook} target="_blank" rel="noopener">Voir Facebook</a>
          </div>
          <div className="pillar rise" data-sd="">
            <p className="eyebrow">Atelier & retrait</p>
            <h3 style={{ marginTop: ".5rem" }}>Brazzaville</h3>
            <p style={{ marginTop: ".5rem", color: "var(--muted)" }}>{BRAND.address}<br />{BRAND.atelier}</p>
            <p style={{ marginTop: ".8rem", fontSize: ".85rem", color: "var(--muted)" }}>Sur rendez-vous — confirmez l&apos;horaire par WhatsApp.</p>
          </div>
        </div>
      </section>
    </>
  );
}
