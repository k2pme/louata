# LOUATA — site vitrine et boutique (maquette)

Proposition de site pour la marque congolaise LOUATA (Brazzaville), développée par Clodlin MANTSILA.
Next.js 16 (App Router), sans base de données : les pièces et contenus sont dans `lib/data.ts`.

## Lancer

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Pages

| Route | Contenu |
|---|---|
| `/` | Accueil : hero, pièces phares, lookbook, sur-mesure, infos |
| `/boutique` | Catalogue, filtres par catégorie/collection (`?c=signature`) |
| `/boutique/[slug]` | Fiche produit : galerie, tailles, panier, WhatsApp |
| `/sur-mesure` | Service sur-mesure / retouches |
| `/lookbook` | Galerie photo |
| `/marque` | Histoire de la marque |
| `/contact` | WhatsApp, Instagram, Facebook, atelier |
| `/journal` | 50 publications officielles Instagram + événements |
| `/evenements` | Agenda des événements LOUATA |
| `/evenements/[slug]` | Fiche événement et galerie photo |
| `/commande` | Commande (récap WhatsApp) |

## Contenus officiels récupérés

- **50 publications Instagram** (2022–2026) : métadonnées, légendes et couvertures dans `lib/social.ts` et `public/photos/louata/social/`.
- **Sélection d’images haute résolution** pour le site (hero, boutique, lookbook, événements) : `public/photos/louata/officiel/`.
- **Événements** : Brunch Louata (28 novembre 2026) et Maison Louata — Alignement Intérieur, définis dans `lib/data.ts`.
- Rapport détaillé : [`docs/louata-reseaux-sociaux.md`](docs/louata-reseaux-sociaux.md).

Sources : [Instagram @louata_la_boutique](https://www.instagram.com/louata_la_boutique/) et [Facebook Louata](https://www.facebook.com/louatahabille).

## Dossier de conception UX

- [`docs/methode-ux-emotionnelle.md`](docs/methode-ux-emotionnelle.md) — méthode et plan d’attaque avant construction d’un site.
- [`docs/louata-emotional-journey-map.md`](docs/louata-emotional-journey-map.md) — outil 1 : Emotional Journey Map du parcours LOUATA.
- [`docs/louata-spec-composants.md`](docs/louata-spec-composants.md) — outil 2 : fiches spec par composant (états, motion, accessibilité, analytics).
- [`docs/louata-go-no-go.md`](docs/louata-go-no-go.md) — outil 3 : checklist Go / No-Go et plan de levée des réserves.

### Travail UX intégré au site

- Logo officiel LOUATA et ses déclinaisons (`public/brand/`) : header, hero, footer, CTA, icônes et favicon.
- Focus visible global et piège de focus dans le panier, les filtres mobiles, la lightbox et le menu mobile.
- Vol vers le panier raccourci, rotation des photos en pause au survol/focus, respect renforcé de `prefers-reduced-motion`.
- Checkout : état « validation en cours », focus sur le premier champ en erreur et sur la confirmation.
- Boutique séparée des services de l’atelier (9 articles à vendre / services sur `/sur-mesure`).

## À personnaliser avant mise en ligne

- Vérifier le numéro WhatsApp, prix, tailles, textes et adresses dans `lib/data.ts`.
- Ajouter les pages légales (mentions, CGV, livraison/retours, confidentialité) et valider les conditions de commande.
- Retirer les mentions « maquette » et `robots: noindex` dans `app/layout.tsx`.
- Lancer les audits performance, accessibilité, mobile réel et cross-browser.
