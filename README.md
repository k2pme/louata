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
| `/contact` | WhatsApp, Instagram, atelier |
| `/commande` | Commande (récap WhatsApp) |

## À personnaliser avant mise en ligne

- Remplacer les images provisoires par les photos officielles LOUATA (`public/photos/louata/`).
- Vérifier le numéro WhatsApp, prix, tailles, textes et adresses dans `lib/data.ts`.
- Ajouter le logo HD et la politique livraison/retours.
- Retirer `robots: noindex` dans `app/layout.tsx` lors de la mise en ligne.
# louata
