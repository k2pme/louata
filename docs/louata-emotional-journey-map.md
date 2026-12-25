# LOUATA — Emotional Journey Map (Outil 1)

**Projet :** site LOUATA — mode africaine moderne, 100 % Made in Congo, Brazzaville  
**Date :** 22 décembre 2026  
**Outils liés :** méthode `docs/methode-ux-emotionnelle.md`  
**Périmètre :** parcours principal sur le site actuel (`/`, `/boutique`, `/boutique/[slug]`, `/sur-mesure`, `/journal`, `/lookbook`, `/commande`)

---

## 1. Intention du projet

**Promesse de marque :** « L'excellence par des mains africaines. »  
**Objectif business :** faire découvrir la maison LOUATA, générer des commandes de prêt-à-porter et des demandes de devis sur-mesure via WhatsApp.  
**Émotions de marque à incarner :** fierté, élégance, chaleur, confiance.  
**Émotions à éviter :** confusion, méfiance, pression commerciale, surcharge visuelle.

**Persona prioritaire — « La cliente LOUATA »**  
Femme ou homme de 25 à 45 ans, actif à Brazzaville ou à Pointe-Noire, découvre la marque via Instagram, le bouche-à-oreille ou WhatsApp. Veut une tenue élégante, moderne, qui valorise le savoir-faire congolais, à un prix lisible et avec une commande simple.

---

## 2. Parcours principal — Achat prêt-à-porter

### Tableau de référence

| # | Étape / Page | Émotion actuelle | Émotion cible | Intensité | Moment de vérité | Preuve / contenu | Interaction clé | Friction à surveiller | Indicateur |
|---|---|---|---|---|---|---|---|---|---|
| 1 | **Arrivée** — `/` | Incertitude | Fierté, curiosité | 80 % | Les 5 premières secondes | Logo officiel, promesse, photos HD, « depuis 2019 » | Hero immédiat, logo lisible, slideshow doux | Chargement lourd, promesse floue, trop d'effets | Scroll > 50 %, clic vers `/boutique` |
| 2 | **Découverte de la maison** — `/` (chiffres, manifeste) | Curiosité | Confiance | 75 % | Bandeau 2019 · 100 % · 2 · 242 et section fondatrice | Chiffres clés, visage d'Edouarda Diayoka, citation, piliers | Révélation progressive, bandeau terracotta | Sections trop longues, animations gratuites | Temps sur page, clic `/marque` ou `/journal` |
| 3 | **Exploration boutique** — `/boutique` | Envie | Clarté, maîtrise | 80 % | Grille des 9 pièces visibles | Photos HD, noms, prix FCFA, catégories, badges | Filtres instantanés, hover/focus, lien clair vers `/sur-mesure` | Mélange articles / services, filtres lents, prix peu visibles | Taux de clic fiche produit, usage des filtres, rebond |
| 4 | **Zoom produit** — `/boutique/[slug]` | Hésitation | Désir, confiance | 85 % | Première photo + nom + prix + taille | Galerie 4/5, description, détails, livraison, WhatsApp | Changement de photo doux, zoom/lightbox, feedback | Photos lentes, tailles ambiguës, livraison peu claire | Ajout panier + clic WhatsApp, temps sur fiche |
| 5 | **Décision** — fiche + panier | Doute | Maîtrise | 90 % | Choix taille puis ajout panier | Récapitulatif, toast, badge panier, animation vol | Pression du bouton, feedback immédiat, réassurance | Erreur silencieuse, animation trop longue | Taux d'ajout panier, abandon panier |
| 6 | **Commande** — `/commande` | Stress | Sérénité | 95 % | Récapitulatif et validation | Articles, quantités, livraison, paiement, total | Confirmation claire, message de succès, lien WhatsApp | Formulaire perçu comme long, erreurs peu visibles | Taux de complétion, clic WhatsApp post-commande |
| 7 | **Fin** — confirmation / footer | Inquiétude | Satisfaction, envie de revenir | 100 % | Message de remerciement personnalisé | Récapitulatif, référence commande, suite proposée | Confirmation calme, liens boutique / Instagram / journal | Sentiment d'abandon après validation | Taux de retour, engagement Instagram, réachat |

### Lecture du rythme émotionnel

- **Montée en puissance :** arrivée → curiosité → désir → décision.
- **Pic de valeur :** étape 4 — la fiche produit doit procurer l'émotion « cette pièce est pour moi ».
- **Pic de satisfaction finale :** étape 6 — la confirmation doit être immédiate et sans ambiguïté.
- **Respiration :** les sections manifeste, lookbook et journal servent de temps calmes entre les moments d'action.

### Recommandations prioritaires pour ce parcours

1. **Hero :** conserver le logo officiel en grand, la promesse et deux CTA maximum ; vérifier que les images arrivent vite sur mobile.
2. **Boutique :** maintenir la séparation visible « articles à vendre / services de l'atelier » ; ne jamais remettre les services dans la grille.
3. **Fiche produit :** placer au-dessus de la ligne de flottaison photo, nom, prix, taille, bouton panier et accès WhatsApp.
4. **Panier :** l'animation de vol vers le panier doit rester sous 700 ms et ne jamais bloquer l'action.
5. **Confirmation :** après validation, proposer systématiquement « retour boutique », « nous suivre sur Instagram » ou « découvrir le journal ».

---

## 3. Parcours secondaire — Sur-mesure & services de l'atelier

| # | Étape / Page | Émotion actuelle | Émotion cible | Intensité | Moment de vérité | Preuve / contenu | Interaction clé | Indicateur |
|---|---|---|---|---|---|---|---|---|
| 1 | **Intérêt** — depuis `/` ou `/boutique` | Curiosité | Confiance | 70 % | Bandeau « Services de l'atelier — hors boutique » | Phrase claire : les services ne sont pas des articles vendus en boutique | Lien visible vers `/sur-mesure` | Clic vers `/sur-mesure` |
| 2 | **Découverte des services** — `/sur-mesure` | Flou | Clarté | 80 % | Cartes « Tenue sur-mesure », « Tenue de cérémonie », « Retouche & ajustement » | Photos HD, prix « à partir de », détails, tag | Cartes lisibles, CTA « Demander un devis » | Clic WhatsApp par service |
| 3 | **Compréhension du processus** — `/sur-mesure` | Hésitation | Rassurance | 85 % | Section « Votre pièce, étape par étape » | 4 étapes : échange, mesures, confection, livraison | Ancrage visuel progressif | Scroll jusqu'à la section |
| 4 | **Passage à l'action** — WhatsApp | Incertitude | Accomplissement | 95 % | Message prérempli | Service nommé dans le message | Ouverture WhatsApp en un clic | Taux de clic devis |

**Point de vigilance :** ne jamais afficher « sur-mesure » comme une collection ou un article dans la boutique. Le sur-mesure est un service de l'atelier, avec son propre parcours.

---

## 4. Parcours tertiaire — Découverte de marque & communauté

| # | Étape / Page | Émotion actuelle | Émotion cible | Intensité | Preuve / contenu | Interaction clé | Indicateur |
|---|---|---|---|---|---|---|---|
| 1 | **Arrivée depuis Instagram / Facebook** — `/journal` ou `/` | Curiosité | Proximité | 75 % | 50 publications, coulisses, événements, actualités | Cartes journal lisibles, filtres | Temps de lecture, scroll |
| 2 | **Exploration visuelle** — `/lookbook` | Admiration | Désir | 85 % | Photos officielles HD, masonry, lightbox | Zoom, navigation clavier, parallaxe douce | Ouverture lightbox, clic produit |
| 3 | **Événements** — `/evenements` | Distance | Envie de participer | 80 % | Brunch Louata, Alignement Intérieur, galeries | Couverture immersive, galerie photo | Clic événement, temps sur page |
| 4 | **Retour vers l'achat** — `/boutique` | Envie | Passage à l'action | 90 % | Lien depuis journal, lookbook ou événement | CTA contextuel | Taux de conversion vers boutique |

---

## 5. Synthèse — les 3 moments à ne pas rater

| Moment | Où | Ce que l'on veut ressentir | Ce qui doit être impeccable |
|---|---|---|---|
| **Pic de valeur** | Fiche produit `/boutique/[slug]` | « Cette pièce est exactement pour moi. » | Photo HD, nom, prix lisible, taille, bouton panier, WhatsApp |
| **Pic de confiance** | Section maison + `/sur-mesure` | « Cette marque est sérieuse, proche et fière de son savoir-faire. » | Fondatrice, chiffres clés, séparation claire boutique/services |
| **Fin de parcours** | Confirmation commande / devis WhatsApp | « C'est clair, je sais ce qui se passe maintenant. » | Récapitulatif, référence, message de remerciement, suite proposée |

---

## 6. Hypothèses à vérifier après lancement

| Hypothèse | Indicateur à mesurer | Seuil de vigilance |
|---|---|---|
| Le hero transmet immédiatement la marque | Scroll > 50 % et clic vers `/boutique` | < 25 % de clic |
| La boutique est claire malgré la séparation services | Taux de clic fiche produit | < 30 % |
| La fiche produit rassure | Ajout panier + clic WhatsApp | < 10 % des visiteurs de fiche |
| La commande est simple | Complétion `/commande` | > 25 % d'abandon |
| Le journal et le lookbook créent du retour | Taux de retour et clics Instagram | À suivre sur 4 semaines |

**Prochaine étape recommandée :** réaliser l'outil 2 (fiche spec par composant) pour le hero, la carte produit, la fiche produit, le panier et la confirmation.
