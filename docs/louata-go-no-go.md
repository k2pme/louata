# LOUATA — Checklist Go / No-Go avant mise en ligne (Outil 3)

**Projet :** site vitrine et boutique LOUATA  
**Date de revue :** 22 décembre 2026  
**Références :** `docs/methode-ux-emotionnelle.md`, `docs/louata-emotional-journey-map.md`, `docs/louata-spec-composants.md`  
**Périmètre audité :** code actuel du dépôt, contenu, images, parcours, accessibilité, technique, mise en ligne.

---

## Verdict de revue

> ### 🟢 GO — démonstration / validation client
> Le site est navigable, le build passe, les contenus officiels (logo, photos, 50 publications, événements) sont intégrés, la boutique est séparée des services de l’atelier.

> ### 🔴 NO-GO — mise en ligne publique en l’état
> 9 bloqueurs P0 doivent être levés avant une ouverture au public : mentions maquette, `noindex`, validation des prix et coordonnées, pages légales, accessibilité clavier/focus, décision sur le parcours de commande, mesure de performance, SEO technique et tests réels mobile.

**Règle de décision :** aucune mise en ligne publique sans la fermeture de **100 % des points P0** et la validation écrite du client.

---

## 1. Légende

| Statut | Signification |
|---|---|
| ✅ Go | Conforme, vérifié, prêt pour la mise en ligne |
| ⚠️ Partiel | Présent mais incomplet, à vérifier ou à renforcer |
| ⛔ No-Go | Bloquant ou manquant pour une mise en ligne publique |
| ➖ N/A | Non applicable à ce projet |

Priorités : **P0** = bloquant lancement · **P1** = à traiter avant ou juste après lancement · **P2** = amélioration continue.

---

## 2. Checklist détaillée

### A. Cadrage & intention

| Point de contrôle | Statut | Constat / preuve | Action attendue | Prio |
|---|---|---|---|---|
| Objectif business et cibles définis | ⚠️ Partiel | Intention présente dans les documents UX ; pas de brief signé par la marque | Valider le brief en 1 atelier avec LOUATA | P1 |
| Émotions de marque définies | ✅ Go | Fierté, élégance, chaleur, confiance (Emotional Journey Map) | — | — |
| Périmètre boutique / services clarifié | ✅ Go | 9 articles dans `PRODUCTS`, 3 services dans `SERVICES` ; `/sur-mesure` séparé | — | — |
| Indicateurs de succès nommés | ✅ Go | Indicateurs présents dans la journey map et les fiches composants | Les instrumenter (voir section I) | P1 |
| Validation client des textes, prix, tailles | ⛔ No-Go | Prix, tailles et descriptions sont indicatifs (maquette) | Faire valider chaque fiche produit par LOUATA | P0 |

---

### B. Contenu & marque

| Point de contrôle | Statut | Constat / preuve | Action attendue | Prio |
|---|---|---|---|---|
| Logo officiel intégré | ✅ Go | `public/brand/` : versions claire, terracotta, wordmark, carré ; utilisé header, hero, footer, CTA | — | — |
| Favicon et icônes | ✅ Go | `app/icon.png`, `app/apple-icon.png`, `app/favicon.ico` régénérés depuis le logo | — | — |
| Photos officielles HD | ✅ Go | 41 images sélectionnées dans `public/photos/louata/officiel/` (max 1800 px) + 50 couvertures sociales | — | — |
| 50 publications & événements | ✅ Go | `lib/social.ts` (50 posts), 2 événements dans `lib/data.ts`, journal et agenda | — | — |
| Textes de marque et microcopies | ⚠️ Partiel | Textes cohérents et français correct ; à relire avec la fondatrice | Relecture finale LOUATA | P1 |
| Mentions « maquette » | ⛔ No-Go | Bandeau `MAQUETTE` dans `app/layout.tsx`, note « Prix indicatif (maquette) » dans `ProductView.tsx`, commentaire dans `lib/data.ts` | Retirer toutes les mentions maquette après validation | P0 |
| Mentions légales / CGV / retours / confidentialité | ⛔ No-Go | Aucune page légale | Rédiger et publier : mentions légales, conditions de vente, livraison/retours, politique de confidentialité | P0 |
| Coordonnées, WhatsApp, adresses | ⚠️ Partiel | Numéro, adresse marché, atelier Poto-Poto renseignés dans `BRAND` ; à confirmer | Confirmation écrite par LOUATA | P0 |
| Réseaux sociaux officiels | ✅ Go | Instagram `@louata_la_boutique`, Facebook `louatahabille` | — | — |
| Textes alternatifs des images | ⚠️ Partiel | Nombreux `alt` utiles ; quelques images décoratives en `alt=""` ; pas d’audit complet | Audit alt image par image | P1 |

---

### C. UX & parcours

| Point de contrôle | Statut | Constat / preuve | Action attendue | Prio |
|---|---|---|---|---|
| Emotional Journey Map livrée | ✅ Go | `docs/louata-emotional-journey-map.md` | — | — |
| Fiches spec par composant livrées | ✅ Go | `docs/louata-spec-composants.md` | — | — |
| Parcours achat sans blocage fonctionnel | ✅ Go | Build OK, pages statiques générées, panier → commande → confirmation | Faire un test de recette complet | P1 |
| Séparation boutique / services lisible | ✅ Go | Bandeau « Services de l’atelier — hors boutique » + page `/sur-mesure` dédiée | — | — |
| États vides et erreurs utiles | ✅ Go | Panier vide, aucun résultat boutique, taille manquante, erreur formulaire, succès commande | — | — |
| État « envoi en cours » au checkout | ⛔ No-Go | Absent dans `Checkout.tsx` | Ajouter un état désactivé/chargement avant validation | P1 |
| État vide du journal filtré | ⚠️ Partiel | Non prévu si une catégorie n’a aucun résultat | Ajouter un message + bouton de réinitialisation | P2 |
| Tests utilisateurs (5 personnes) | ⛔ No-Go | Non réalisés | Lancer 5 tests rapides sur les 3 parcours clés | P1 |
| Microcopies validées par la marque | ⚠️ Partiel | Textes de travail cohérents | Relecture LOUATA | P1 |

---

### D. Design & motion

| Point de contrôle | Statut | Constat / preuve | Action attendue | Prio |
|---|---|---|---|---|
| Direction artistique cohérente | ✅ Go | Palette sand/ink/terracotta, typographies Next/font, photos officielles, logo | — | — |
| `prefers-reduced-motion` respecté | ✅ Go | Présent dans `globals.css`, Hero, ProductCard, flyToCart | Vérifier aussi EventCard et ScrollFx | P1 |
| Durées d’animation conformes aux cibles | ⚠️ Partiel | Vol panier 900 ms (cible 650–700 ms) ; menu mobile 550 ms (cible 300–350 ms) | Ajuster les durées | P1 |
| Rotation automatique des photos produit | ⛔ No-Go | Rotation continue sans pause au survol/focus | Mettre en pause au survol/focus | P1 |
| Focus visible sur tous les interactifs | ⛔ No-Go | Pas de `:focus-visible` global sur liens/boutons/cartes | Ajouter un contour visible et contrasté | P0 |
| Responsive mobile | ⚠️ Partiel | Breakpoints présents ; captures desktop et contrôle visuel partiel | Tester sur vrais mobiles (360, 390, 430 px) | P0 |
| Contraste et lisibilité | ⚠️ Partiel | Palette globalement lisible ; pas d’audit chiffré | Audit contraste (WCAG AA) | P1 |

---

### E. Accessibilité

| Point de contrôle | Statut | Constat / preuve | Action attendue | Prio |
|---|---|---|---|---|
| Langue du document | ✅ Go | `<html lang="fr">` | — | — |
| Navigation clavier complète | ⚠️ Partiel | Liens/boutons natifs, Échap géré sur panneaux ; focus visible manquant | Ajouter focus visible + tester tout au clavier | P0 |
| Piège de focus dans panneaux | ⛔ No-Go | Non implémenté pour panier, filtres mobiles, lightbox, menu | Ajouter focus trap + restitution du focus | P0 |
| Labels et erreurs de formulaire | ✅ Go | Labels `htmlFor`, `role="alert"`, `aria-live` sur compteur et toast | Déplacer le focus sur le premier champ en erreur / la confirmation | P1 |
| `aria-modal` et rôles | ✅ Go | Lightbox `role="dialog" aria-modal="true"` ; panier `aria-hidden`/`aria-label` | Compléter pour les autres panneaux | P1 |
| Accessibilité sans animation | ✅ Go | Informations et actions accessibles sans attendre une animation | — | — |
| Vidéos d’événements | ⚠️ Partiel | `EventCard` lance la vidéo automatiquement, sans contrôle utilisateur | Ajouter bouton lecture/pause et respecter `prefers-reduced-motion` | P1 |
| Audit axe / WCAG | ⛔ No-Go | Non réalisé | Lancer un audit automatisé + manuel | P1 |

---

### F. Performance

| Point de contrôle | Statut | Constat / preuve | Action attendue | Prio |
|---|---|---|---|---|
| Images optimisées et redimensionnées | ✅ Go | Sources compressées, Next/Image, `sizes` sur la majorité des images | — | — |
| Priorité LCP sur le hero | ✅ Go | Image logo/hero en `priority` | Vérifier le LCP réel | P1 |
| Polices optimisées | ✅ Go | `next/font` (Cormorant Garamond, Manrope, Playfair Display) | — | — |
| Lazy loading sous la ligne de flottaison | ✅ Go | Par défaut Next/Image | — | — |
| Mesure Lighthouse mobile | ⛔ No-Go | Non mesurée | Lancer Lighthouse mobile sur `/`, `/boutique`, `/boutique/[slug]` | P0 |
| CLS et Core Web Vitals | ⚠️ Partiel | Non mesurés ; animations et images nombreuses | Relever CLS/LCP/INP et corriger les écarts | P1 |
| Test réseau mobile réel | ⛔ No-Go | Non réalisé | Tester en 4G/3G simulée | P1 |

---

### G. SEO & technique

| Point de contrôle | Statut | Constat / preuve | Action attendue | Prio |
|---|---|---|---|---|
| Titres et descriptions par page | ✅ Go | Metadata présents sur toutes les pages | — | — |
| `robots: noindex` | ⛔ No-Go | `robots: { index: false, follow: false }` dans `app/layout.tsx` | Retirer lors de la mise en ligne | P0 |
| `robots.txt` et `sitemap.xml` | ⛔ No-Go | Absents | Générer après validation du domaine | P0 |
| Open Graph / partage social | ⚠️ Partiel | Open Graph sur fiches produit ; pas d’image OG globale ni sur pages principales | Ajouter image OG LOUATA et balises par page | P1 |
| Données structurées | ⚠️ Partiel | JSON-LD `Product` sur les fiches ; pas d’`Organization` / `LocalBusiness` | Ajouter JSON-LD marque et atelier | P1 |
| Page 404 | ✅ Go | `app/not-found.tsx` | — | — |
| Liens internes valides | ✅ Go | Navigation, journal, événements, footer ; build statique OK | Vérifier les liens externes | P1 |
| Build de production | ✅ Go | `npm run build` OK (30 pages statiques) | — | — |
| Lint | ✅ Go | `npm run lint` OK | — | — |
| Domain & HTTPS | ⛔ No-Go | Aucun domaine de production défini dans le dépôt | Configurer domaine, DNS, HTTPS, `SITE_URL` | P0 |
| Tests cross-browser | ⛔ No-Go | Non réalisés | Tester Chrome, Safari, Firefox, mobile | P0 |

---

### H. Éthique, données & conformité

| Point de contrôle | Statut | Constat / preuve | Action attendue | Prio |
|---|---|---|---|---|
| Absence de dark patterns | ✅ Go | Pas de fausse rareté ni de compte à rebours artificiel | — | — |
| Fonctionnement réel de la commande | ⛔ No-Go | Checkout = maquette, aucune commande réelle ; parcours basé sur WhatsApp | Trancher : commande WhatsApp officielle ou paiement en ligne ; retirer la mention maquette | P0 |
| Données personnelles du formulaire | ⛔ No-Go | Collecte nom, téléphone, adresse sans politique de confidentialité | Publier la politique et limiter les données au nécessaire | P0 |
| Cookies / analytics | ✅ Go | Aucun traceur installé aujourd’hui | Si analytics ajouté, prévoir information/consentement selon le cas | P1 |
| Informations de livraison et retours | ⚠️ Partiel | Zones et frais indicatifs dans `SHIPPING` | Confirmer conditions réelles et publier | P0 |

---

### I. Mesure & amélioration

| Point de contrôle | Statut | Constat / preuve | Action attendue | Prio |
|---|---|---|---|---|
| Plan de mesure / KPI | ✅ Go | Défini dans la journey map et les fiches composants | — | — |
| Analytics instrumenté | ⛔ No-Go | Aucun outil ni événement en place | Installer un outil respectueux et implémenter les événements listés | P1 |
| Suivi des conversions WhatsApp | ⛔ No-Go | Aucun suivi | Ajouter paramètres/événements `whatsapp_click` | P1 |
| Boucle de retour utilisateur (CSAT/SEQ) | ⛔ No-Go | Non prévue | Ajouter une question de satisfaction après commande/devis | P2 |

---

## 3. Synthèse des bloquants P0

| # | Bloquant P0 | Fichier / zone concerné | Action |
|---|---|---|---|
| 1 | Mentions « maquette » visibles | `app/layout.tsx`, `components/ProductView.tsx`, `lib/data.ts` | Retirer bandeau, note et commentaires après validation |
| 2 | `noindex` actif | `app/layout.tsx` | Passer `index: true, follow: true` à la mise en ligne |
| 3 | Prix, tailles, textes et coordonnées non validés | `lib/data.ts`, fiches produit | Validation écrite LOUATA |
| 4 | Pages légales absentes | `app/` | Créer mentions légales, CGV, livraison/retours, confidentialité |
| 5 | Parcours de commande non tranché | `/commande`, WhatsApp | Choisir commande WhatsApp officielle ou paiement en ligne, retirer la mention maquette |
| 6 | Focus visible et piège de focus manquants | `globals.css`, panier, filtres, lightbox, menu | Corriger l’accessibilité clavier |
| 7 | Performance non mesurée | `/`, `/boutique`, `/boutique/[slug]` | Lighthouse mobile + corriger LCP/CLS |
| 8 | Domaine, SEO technique et tests réels absents | configuration, `robots.txt`, `sitemap.xml` | Configurer domaine/HTTPS, générer sitemap/robots, tester mobile et navigateurs |
| 9 | Responsive mobile non testé sur appareils réels | toutes pages | Tester sur Android et iPhone réels |

---

## 4. Plan de levée des réserves — 5 jours

| Jour | Actions | Responsable |
|---|---|---|
| **J1** | Atelier de validation LOUATA : brief, prix, tailles, textes, coordonnées, WhatsApp, décision parcours commande | LOUATA + Clodlin |
| **J2** | Rédaction et intégration des pages légales + retrait des mentions maquette + mise à jour `SHIPPING` | Clodlin + LOUATA |
| **J3** | Accessibilité : focus visible global, focus trap panier/filtres/lightbox/menu, durées motion, pause rotation produit | Clodlin |
| **J4** | SEO technique : `noindex` retiré à la mise en ligne, `robots.txt`, `sitemap.xml`, OG, JSON-LD Organisation ; Lighthouse mobile et corrections | Clodlin |
| **J5** | Recette complète : clavier, mobile réel, cross-browser, 5 tests utilisateurs, décision Go/No-Go finale | Clodlin + LOUATA |

---

## 5. Critères de passage en Go

La mise en ligne publique peut être prononcée uniquement si :

- [ ] Tous les points **P0** sont passés à ✅ avec preuve (capture, test, URL, validation écrite).
- [ ] `npm run build` et `npm run lint` passent sans erreur.
- [ ] Les pages légales sont en ligne.
- [ ] Le parcours commande ou devis WhatsApp est validé et testé de bout en bout.
- [ ] Lighthouse mobile : performance, accessibilité et SEO vérifiés avec seuils convenus.
- [ ] Navigation clavier et focus visible validés sur les composants clés.
- [ ] Test mobile réel et cross-browser validé.
- [ ] `robots: noindex` retiré et sitemap/robots.txt disponibles.
- [ ] Validation écrite finale de LOUATA sur les contenus, prix, coordonnées et conditions.

---

## 6. Décision finale

| Date | Décision | Décideurs | Signature / validation |
|---|---|---|---|
| 22/12/2026 | 🟢 GO démonstration — 🔴 NO-GO mise en ligne publique | Clodlin MANTSILA | Revue initiale |
| | | | |
| | | | |

**Prochaine étape recommandée :** outil 4 — plan de mesure et d’analytics (événements, KPI, tableau de bord de lancement).
