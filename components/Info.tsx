import { BRAND } from "@/lib/data";

export default function Info() {
  return (
    <section>
      <div className="wrap info">
        {[["Fait à Brazzaville", "Chaque pièce est conçue et confectionnée au Congo, avec soin et savoir-faire local."],
          ["Sur-mesure & retouches", "Prise de mesures, créations personnalisées et retouches à l'atelier."],
          ["Livraison & retrait", "Retrait atelier à Poto-Poto / Marché Total Bacongo. Livraison sur Brazzaville (et au-delà sur demande)."],
          ["Commande facile", `Une question ou une commande ? Écrivez-nous sur WhatsApp ${BRAND.phone}.`]].map(([h, p]) => (
          <div key={h} className="rise" data-sd=""><h3>{h}</h3><p>{p}</p></div>
        ))}
      </div>
    </section>
  );
}
