# LOUATA — Fiches spec par composant (Outil 2)

**Projet :** site LOUATA  
**Date :** 22 décembre 2026  
**Document lié :** `docs/methode-ux-emotionnelle.md` et `docs/louata-emotional-journey-map.md`  
**Usage :** à lire avec le code avant toute modification d'interface. Chaque composant important possède une intention, des états, un comportement mobile, une règle d'accessibilité et un indicateur de réussite.

---

## 0. Conventions communes

### Tokens motion

| Usage | Durée cible | Easing |
|---|---|---|
| Pression bouton / carte | 80–140 ms | `cubic-bezier(.22,1,.36,1)` |
| Survol / focus | 150–220 ms | `ease-out` |
| Changement d'état (onglet, filtre) | 150–250 ms | `ease-out` |
| Ouverture menu / panneau | 300–350 ms | `cubic-bezier(.22,1,.36,1)` |
| Apparition de section | 350–500 ms | `cubic-bezier(.22,1,.36,1)` |
| Vol vers panier | 650–700 ms | arc en deux axes |
| Confirmation / toast | 200–300 ms | `cubic-bezier(.22,1,.36,1)` |

**Règle absolue :** `prefers-reduced-motion: reduce` supprime ou réduit toute animation non essentielle. Aucune information ni action ne dépend d'une animation.

### Règles d'accessibilité transverses

- Focus visible obligatoire sur tous les liens, boutons, cartes interactives et champs (`:focus-visible`).
- Cibles tactiles ≥ 44 × 44 px sur mobile.
- Toute erreur est annoncée (`role="alert"`) ; tout compteur ou toast utilise `aria-live="polite"` ou `role="status"`.
- Les panneaux (panier, filtres, lightbox, menu) piègent le focus, se ferment par `Échap` et restituent le focus au bouton d'origine.
- Les images de contenu ont un texte alternatif utile ; les images décoratives ont `alt=""`.
- Les prix, tailles et disponibilités sont lisibles sans couleur ni animation.

### Nommage des événements analytics

`page_view`, `hero_cta_click`, `product_click`, `add_to_cart`, `remove_from_cart`, `cart_open`, `begin_checkout`, `checkout_confirm`, `whatsapp_click`, `service_quote_click`, `journal_click`, `lookbook_open`, `event_open`, `filter_apply`, `search_submit`.

Chaque événement porte au minimum : `page`, `component`, `label` et, si pertinent, `product_slug` ou `service_slug`.

---

## 1. Synthèse des composants

| Composant | Page / fichiers | Priorité | Émotion cible | Indicateur clé |
|---|---|---|---|---|
| Header & navigation | `components/Header.tsx` | P0 | Confiance, maîtrise | Clic navigation, ouverture panier |
| Hero | `components/Hero.tsx` | P0 | Fierté, curiosité | Scroll > 50 %, clic CTA |
| Carte produit | `components/ProductCard.tsx` | P0 | Désir | Clic fiche produit |
| Fiche produit | `components/ProductView.tsx` | P0 | Désir, confiance | Ajout panier, clic WhatsApp |
| Boutique & filtres | `components/ShopGrid.tsx` | P0 | Clarté, contrôle | Filtre appliqué, clic produit |
| Panier & vol panier | `components/CartDrawer.tsx`, `lib/flyToCart.ts` | P0 | Maîtrise, satisfaction | Taux d'ajout, clic Commander |
| Commande & confirmation | `components/Checkout.tsx` | P0 | Sérénité | Complétion, clic WhatsApp |
| Cartes service atelier | `app/sur-mesure/page.tsx` | P0 | Confiance, clarté | Clic « Demander un devis » |
| Journal / cartes sociales | `components/SocialGrid.tsx` | P1 | Proximité, curiosité | Clic publication / journal |
| Lookbook & Lightbox | `components/LookbookGrid.tsx`, `Lightbox.tsx` | P1 | Admiration | Ouverture visionneuse |
| Événements | `components/EventCard.tsx`, `EventGallery.tsx` | P1 | Envie de participer | Clic événement |
| Footer & bandeau CTA | `components/Footer.tsx`, `app/page.tsx` | P1 | Sérénité | Clic WhatsApp / boutique |

---

## 2. Fiches détaillées

### 2.1 Header & navigation

| Élément | Spécification |
|---|---|
| **Fichier** | `components/Header.tsx` |
| **Priorité** | P0 |
| **Objectif utilisateur** | Savoir où il est et accéder en un clic aux pages clés |
| **Émotion** | Neutre → confiance / maîtrise |
| **Déclencheur** | Survol, focus clavier, clic, ouverture du menu mobile |
| **Réponse visuelle** | Soulignement animé du lien actif ; badge panier qui rebondit et passe à l'or ; menu mobile en volet |
| **Durée / easing** | Lien actif : 300–500 ms (`grow`) ; badge : 480 ms ; pression panier : 160 ms ; menu mobile cible : 320 ms (actuel 550 ms → à réduire) |
| **Récompense** | Repère immédiat de la position et accès direct au panier |
| **Fréquence** | À chaque interaction |
| **Mobile** | Logo 40 px de haut, burger 42 px, panier compact sans libellé, menu plein écran `clip-path` |
| **Accessibilité** | `aria-current="page"`, `aria-expanded`, `aria-controls="mmenu"`, fermeture par `Échap`, focus visible à ajouter |
| **États** | Défaut / survol / focus / actif / menu ouvert / panier avec badge 0 ou > 0 |
| **Microcopy** | « Boutique », « Sur-mesure », « Lookbook », « Journal », « La marque », « Contact », « Panier » |
| **Analytics** | `nav_click {label}`, `cart_open`, `menu_open` |
| **Critères d'acceptation** | Le lien actif est identifiable sans couleur ; le menu se ferme par Échap ; le logo reste lisible à 360 px de large |
| **Écart actuel** | Ajouter un `:focus-visible` global sur les liens/boutons ; ramener le menu mobile à 300–350 ms |

---

### 2.2 Hero (accueil)

| Élément | Spécification |
|---|---|
| **Fichier** | `components/Hero.tsx` |
| **Priorité** | P0 |
| **Objectif utilisateur** | Comprendre en 5 secondes qui est LOUATA et ce qu'elle propose |
| **Émotion** | Incertitude → fierté, curiosité |
| **Déclencheur** | Arrivée sur `/` ; mouvement de pointeur sur desktop ; défilement |
| **Réponse visuelle** | Logo officiel fixe, diaporama de photos (3,8 s), colonne latérale (3,2 s), carte produit en fondu (5 s), léger parallaxe pointeur, soulignement des CTA |
| **Durée / easing** | Transition photo 0,8–1 s ; crossfade carte produit 380 ms ; parallaxe douce ; animations désactivées si `prefers-reduced-motion` |
| **Récompense** | Découverte immédiate de l'univers visuel et des deux portes d'entrée : collection / WhatsApp |
| **Fréquence** | Diaporama : une fois sur la page ; parallaxe : au mouvement |
| **Mobile** | Collage en premier, texte ensuite ; logo responsive ; boutons empilés ; arrêt des effets pointeur |
| **Accessibilité** | `h1` porté par le logo avec `aria-label` ; textes alternatifs sur photos ; boutons focusables ; pas de mouvement automatique si mouvement réduit |
| **États** | Chargement image prioritaire / diapositives / CTA survol / focus |
| **Microcopy** | Kicker « Brazzaville — depuis 2019 » ; promesse « L'excellence par des mains africaines. » ; CTA « Découvrir la collection → », « Commander sur WhatsApp » |
| **Analytics** | `hero_cta_click {label}`, `scroll_depth_50` |
| **Critères d'acceptation** | Le logo est lisible sans attendre une animation ; le premier écran tient sur mobile 360 × 740 px ; aucune image ne clignote au chargement |
| **Écart actuel** | Vérifier le poids des images hero sur mobile et le LCP ; éviter que le diaporama change pendant une lecture |

---

### 2.3 Carte produit

| Élément | Spécification |
|---|---|
| **Fichier** | `components/ProductCard.tsx` |
| **Priorité** | P0 |
| **Objectif utilisateur** | Repérer rapidement une pièce et son prix, puis ouvrir sa fiche |
| **Émotion** | Exploration → désir |
| **Déclencheur** | Entrée dans le viewport ; survol ; focus ; clic |
| **Réponse visuelle** | Photos secondaires qui défilent seules (3,4 s, décalage par colonne), zoom lent à l'ouverture, ombre portée au survol, badge catégorie |
| **Durée / easing** | Fondu photo 1 s ; zoom 5 s ; ombre 0,5 s ; survol image 0,8 s ; animations coupées si mouvement réduit |
| **Récompense** | Découverte de plusieurs angles d'une pièce sans quitter la grille |
| **Fréquence** | Une rotation toutes les 3,4 s ; doit s'arrêter au survol/focus (à ajouter) |
| **Mobile** | Grille 2 colonnes en boutique, 1 colonne en accueil mobile ; pas de survol ; tap direct vers la fiche |
| **Accessibilité** | Carte entièrement cliquable ; alternative textuelle sur la première image ; focus visible à ajouter ; mouvement automatique désactivable |
| **États** | Défaut / survol / focus / pression / image en chargement / badge absent ou présent |
| **Microcopy** | Nom, collection, prix formaté FCFA/CAD, badge « Signature », « Populaire », « Nouveau » |
| **Analytics** | `product_click {slug, collection}` |
| **Critères d'acceptation** | Le prix reste lisible à 320 px ; la carte ne déclenche pas de scroll horizontal ; le clic clavier ouvre la fiche |
| **Écart actuel** | Ajouter pause de la rotation au survol/focus et un contour `:focus-visible` |

---

### 2.4 Fiche produit

| Élément | Spécification |
|---|---|
| **Fichier** | `components/ProductView.tsx` |
| **Priorité** | P0 |
| **Objectif utilisateur** | Comprendre la pièce, choisir une taille et l'ajouter au panier ou demander conseil |
| **Émotion** | Hésitation → désir, confiance |
| **Déclencheur** | Clic sur une carte, changement de photo, choix de taille, ajout panier, clic WhatsApp |
| **Réponse visuelle** | Galerie avec miniatures et fondu ; zoom plein écran ; sélection de taille en contraste ; vol de la photo vers le panier ; toast de confirmation |
| **Durée / easing** | Fondu photo 0,6 s ; zoom image 0,9 s ; vol panier 900 ms → **cible 650–700 ms** ; toast 2,6 s ; pression bouton 160 ms |
| **Récompense** | Confirmation visuelle immédiate que la pièce est ajoutée et que le prix total est mis à jour |
| **Fréquence** | Changement photo à la demande ; ajout panier à chaque clic ; toast une fois par ajout |
| **Mobile** | Galerie pleine largeur, miniatures en carrousel horizontal sous l'image, infos empilées, CTA collants si possible |
| **Accessibilité** | `aria-label` sur miniatures et zoom ; `aria-pressed` sur taille ; erreur « Choisissez une taille. » en `role="alert"` ; lightbox fermable au clavier ; focus à restituer après fermeture |
| **États** | Défaut / image active / zoom ouvert / taille non choisie / erreur / ajout en cours / ajouté |
| **Microcopy** | « Choisissez une taille. », « Ajouter au panier — … », « Une question ? WhatsApp », « Agrandir ⤢ » |
| **Analytics** | `product_view {slug}`, `size_select`, `add_to_cart {slug, size, qty}`, `whatsapp_click {slug}` |
| **Critères d'acceptation** | Sans taille, aucun ajout silencieux ; après ajout, le compteur panier et le toast changent ; l'utilisateur peut agrandir la photo au clavier |
| **Écart actuel** | Réduire le vol panier sous 700 ms (ou considérer 900 ms comme animation exceptionnelle) ; piéger le focus dans la lightbox ; rendre le toast accessible (`role="status"` déjà présent) |

---

### 2.5 Boutique, recherche et filtres

| Élément | Spécification |
|---|---|
| **Fichier** | `components/ShopGrid.tsx` |
| **Priorité** | P0 |
| **Objectif utilisateur** | Trouver une pièce par mot-clé, catégorie, collection, taille ou prix, sans se perdre |
| **Émotion** | Curiosité → clarté, contrôle |
| **Déclencheur** | Saisie de recherche (debounce 220 ms) ; clic filtre ; changement tri ; ouverture filtres mobile |
| **Réponse visuelle** | Résultats mis à jour instantanément, compteur `aria-live`, pastilles de filtres actifs, bouton « Tout effacer », état vide |
| **Durée / easing** | Mise à jour grille ≤ 150 ms ; ouverture panneau filtres 400 ms → cible 300 ms |
| **Récompense** | Réduction visible de l'effort : l'utilisateur voit le nombre de pièces correspondre à ses critères |
| **Fréquence** | À chaque modification de filtre ou recherche stabilisée |
| **Mobile** | Filtres dans un tiroir latéral avec voile, bouton « Voir N pièces », fermeture par Échap et clic extérieur |
| **Accessibilité** | Label sur la recherche ; `aria-pressed` sur les chips ; compteur en `aria-live="polite"` ; ordre de tabulation logique ; focus piégé dans le tiroir |
| **États** | Chargement initial (fallback serveur) / résultats / aucun résultat / filtres actifs / tiroir ouvert / recherche vidée |
| **Microcopy** | « Rechercher une pièce », « Disponible maintenant », « Aucune pièce ne correspond à votre recherche. », « Effacer les filtres » |
| **Analytics** | `filter_apply {type, value}`, `search_submit {query}`, `sort_change` |
| **Critères d'acceptation** | Les filtres sont partageables par URL ; un filtre sans résultat reste visible pour être retiré ; la boutique ne contient que les articles à vendre (9 pièces) |
| **Écart actuel** | Vérifier que le tiroir mobile rend le focus au bouton « Filtres » à la fermeture |

---

### 2.6 Panier & vol vers le panier

| Élément | Spécification |
|---|---|
| **Fichier** | `components/CartDrawer.tsx`, `lib/flyToCart.ts`, `components/Store.tsx` |
| **Priorité** | P0 |
| **Objectif utilisateur** | Voir ce qu'il a choisi, ajuster les quantités et passer commande |
| **Émotion** | Doute → maîtrise, satisfaction |
| **Déclencheur** | Ajout panier ; clic sur le bouton panier ; suppression ; changement de quantité |
| **Réponse visuelle** | Photo qui vole en arc vers le bouton panier, éclat de coquillages, onde sur le bouton, badge qui rebondit, tiroir latéral, toast |
| **Durée / easing** | Vol 650–700 ms (actuel 900 ms) ; onde 650 ms ; rebond panier 520 ms ; badge 480 ms ; tiroir 400 ms (cible 300 ms) ; voile 300 ms |
| **Récompense** | Certitude immédiate que l'article est dans le panier et visibilité du sous-total |
| **Fréquence** | À chaque ajout ; pas de rejouer l'effet lors d'une simple ouverture |
| **Mobile** | Tiroir pleine largeur ; cibles ± ≥ 44 px ; vol adapté ou désactivé si mouvement réduit ; pas de blocage du scroll de la page |
| **Accessibilité** | `aria-label="Panier"`, `aria-hidden` quand fermé, `aria-live` sur le toast, focus piégé et restitué, `Échap` ferme |
| **États** | Vide / une ou plusieurs lignes / quantité 1 à 10 / suppression / ancienne ligne de service nettoyée / sous-total mis à jour |
| **Microcopy** | « Votre panier est vide. », « Commander → », « Retirer », « Sous-total » |
| **Analytics** | `add_to_cart`, `remove_from_cart`, `cart_open`, `begin_checkout` |
| **Critères d'acceptation** | Le sous-total est exact ; le panier n'accepte plus d'anciens services ; la commande reste possible au clavier |
| **Écart actuel** | Réduire le vol à 650 ms ; piéger le focus dans le tiroir ; annoncer le toast aux lecteurs d'écran |

---

### 2.7 Commande & confirmation

| Élément | Spécification |
|---|---|
| **Fichier** | `components/Checkout.tsx` |
| **Priorité** | P0 |
| **Objectif utilisateur** | Finaliser sa commande sans stress et savoir immédiatement ce qui se passe ensuite |
| **Émotion** | Stress → sérénité, satisfaction |
| **Déclencheur** | Arrivée sur `/commande` ; soumission du formulaire ; clic WhatsApp |
| **Réponse visuelle** | Validation des champs, message d'erreur explicite, écran de succès personnalisé avec référence et récapitulatif |
| **Durée / easing** | Retour d'erreur immédiat ; apparition confirmation 200–300 ms ; pas d'animation bloquante |
| **Récompense** | Numéro de commande, message de remerciement, CTA WhatsApp et retour boutique |
| **Fréquence** | Une fois par commande |
| **Mobile** | Formulaire en une colonne ; sélecteur de livraison lisible ; bouton pleine largeur ; récapitulatif lisible |
| **Accessibilité** | Labels reliés aux champs (`htmlFor`), erreurs en `role="alert"`, focus sur le premier champ en erreur, boutons radio accessibles, écran de succès annoncé |
| **États** | Panier vide / formulaire par défaut / erreur / envoi en cours (à ajouter) / confirmation |
| **Microcopy** | « Vos informations », « Valider la commande — … », « Merci, {prénom} ! », « Envoyer le récapitulatif sur WhatsApp » |
| **Analytics** | `begin_checkout`, `checkout_confirm`, `whatsapp_click {contexte: confirmation}` |
| **Critères d'acceptation** | Une erreur ne disparaît pas sans correction ; le message WhatsApp reprend articles, livraison, paiement et total ; aucune commande réelle n'est prétendue |
| **Écart actuel** | Prévoir un état « envoi en cours » et déplacer le focus sur le titre de confirmation |

---

### 2.8 Cartes service de l'atelier (Sur-mesure)

| Élément | Spécification |
|---|---|
| **Fichier** | `app/sur-mesure/page.tsx` |
| **Priorité** | P0 |
| **Objectif utilisateur** | Comprendre les services proposés hors boutique et demander un devis |
| **Émotion** | Flou → clarté, confiance |
| **Déclencheur** | Arrivée depuis la navigation ou le bandeau « Services de l'atelier — hors boutique » ; survol carte ; clic devis |
| **Réponse visuelle** | Légère mise à l'échelle de l'image au survol, badge de service, bouton devis WhatsApp |
| **Durée / easing** | Zoom image 0,8 s ; survol 0,3 s ; retour à l'état normal sans rebond |
| **Récompense** | Compréhension immédiate du périmètre (« ce n'est pas un article en boutique ») et accès direct au devis |
| **Fréquence** | À la demande |
| **Mobile** | Cartes en une colonne ; CTA WhatsApp pleine largeur ou lisible ; pas de dépendance au survol |
| **Accessibilité** | Titres de section hiérarchisés ; images décoratives avec alt utile ; bouton WhatsApp explicite ; prix « à partir de » lisible |
| **États** | Défaut / survol / focus / chargement image |
| **Microcopy** | « Sur devis », « Service atelier », « À partir de … », « Demander un devis » |
| **Analytics** | `service_quote_click {service_slug}` |
| **Critères d'acceptation** | Les services ne sont jamais ajoutables au panier ; le message WhatsApp préremplit le nom du service ; la page explique la différence avec la boutique |
| **Écart actuel** | Vérifier le chargement des images de services sur mobile ; ajouter focus visible |

---

### 2.9 Journal & carte de publication

| Élément | Spécification |
|---|---|
| **Fichier** | `components/SocialGrid.tsx`, `app/journal/page.tsx` |
| **Priorité** | P1 |
| **Objectif utilisateur** | Découvrir la vie de la marque et les nouveautés sans quitter le site |
| **Émotion** | Curiosité → proximité, confiance |
| **Déclencheur** | Survol / focus / clic sur une carte ; filtre par catégorie |
| **Réponse visuelle** | Élévation de la carte, zoom doux de l'image, badge type (Photo / Carrousel / Reel) |
| **Durée / easing** | Translation 0,4 s ; ombre 0,4 s ; zoom image 0,8 s |
| **Récompense** | Accès à une publication utile et à l'univers de la marque ; lien vers la source Instagram |
| **Fréquence** | À chaque interaction |
| **Mobile** | Grille 1 colonne ; cartes tactiles ; texte limité à 3 lignes |
| **Accessibilité** | Liens externes explicites ; focus visible ; images avec alternative textuelle ; pas de contenu essentiel uniquement dans l'image |
| **États** | Défaut / survol / focus / filtre actif / liste vide (à prévoir si un filtre n'a aucun résultat) |
| **Microcopy** | « Voir la publication Instagram → », « Tout le journal → », catégories |
| **Analytics** | `journal_click {post_id, category}`, `journal_filter` |
| **Critères d'acceptation** | Les 50 publications sont affichables ; les filtres fonctionnent au clavier ; les images sont optimisées et ne dégradent pas le chargement |
| **Écart actuel** | Prévoir un état vide pour un filtre sans résultat (si de futures catégories sont ajoutées) |

---

### 2.10 Lookbook & Lightbox

| Élément | Spécification |
|---|---|
| **Fichier** | `components/LookbookGrid.tsx`, `components/Lightbox.tsx` |
| **Priorité** | P1 |
| **Objectif utilisateur** | Explorer les créations en images et agrandir une photo |
| **Émotion** | Admiration → envie |
| **Déclencheur** | Clic sur une vignette ; navigation clavier ou tactile dans la visionneuse |
| **Réponse visuelle** | Grille masonry, parallaxe douce, visionneuse plein écran avec image qui se pose, flèches précédent/suivant |
| **Durée / easing** | Ouverture 0,3 s ; image 0,4 s ; parallaxe désactivée si mouvement réduit |
| **Récompense** | Vision confortable d'une création et navigation fluide d'une image à l'autre |
| **Fréquence** | À la demande |
| **Mobile** | Masonry 2 colonnes ; balayage tactile ; boutons précédent/suivant en bas |
| **Accessibilité** | `role="dialog"`, `aria-modal="true"`, fermeture `Échap`, flèches clavier, focus piégé et restitué, légende lisible |
| **États** | Grille / visionneuse ouverte / première image / dernière image / chargement |
| **Microcopy** | « Agrandir : … », « Précédent », « Suivant », « Fermer » |
| **Analytics** | `lookbook_open {image}`, `lookbook_nav` |
| **Critères d'acceptation** | La visionneuse ne laisse pas le scroll de la page derrière elle ; le focus ne s'échappe pas ; les images ne sont pas déformées |
| **Écart actuel** | Ajouter le piège de focus et la restitution du focus à la fermeture |

---

### 2.11 Événements

| Élément | Spécification |
|---|---|
| **Fichier** | `components/EventCard.tsx`, `components/EventGallery.tsx` |
| **Priorité** | P1 |
| **Objectif utilisateur** | Découvrir les rendez-vous LOUATA et revivre les éditions passées |
| **Émotion** | Distance → envie de participer |
| **Déclencheur** | Survol / focus / clic carte ; lecture galerie |
| **Réponse visuelle** | Zoom d'image au survol ; carte agrandie à l'entrée dans la section ; galerie masonry |
| **Durée / easing** | Zoom 1,2 s ; apparition galerie 0,8 s |
| **Récompense** | Contenu immersif et information claire (date, lieu, nombre de médias) |
| **Fréquence** | À la demande |
| **Mobile** | Grille 1 colonne ; première carte pleine largeur ; galerie 2 colonnes |
| **Accessibilité** | Date et lieu en texte ; focus visible ; vidéo sans lecture automatique obligatoire (ou bouton) |
| **États** | Défaut / survol / focus / vidéo en lecture / galerie ouverte |
| **Microcopy** | « Voir l'événement → », date, lieu |
| **Analytics** | `event_open {slug}`, `event_gallery_open` |
| **Critères d'acceptation** | La date et le lieu restent lisibles sur l'image ; les vidéos ne démarrent pas avec son ; la galerie est accessible au clavier |

---

## 3. Écarts prioritaires à corriger avant mise en ligne

| Priorité | Écart | Action |
|---|---|---|
| P0 | Aucun `:focus-visible` global sur liens/boutons/cartes | Ajouter un contour net et contrasté sur tous les éléments interactifs |
| P0 | Panier, filtres mobiles et lightbox ne piègent pas toujours le focus | Ajouter focus trap + restitution au déclencheur |
| P0 | Le panier peut contenir d'anciennes lignes de services | Déjà nettoyé au chargement : conserver ce garde-fou |
| P1 | Vol vers le panier à 900 ms | Réduire à 650–700 ms et conserver l'instantané si `prefers-reduced-motion` |
| P1 | Rotation automatique des photos de cartes produit | Mettre en pause au survol/focus et respecter le mouvement réduit |
| P1 | Menu mobile à 550 ms | Réduire à 300–350 ms |
| P1 | Checkout sans état « envoi en cours » | Ajouter un état désactivé/chargement et le focus sur la confirmation |
| P1 | Événements : vidéos en lecture automatique | Prévoir un bouton lecture et ne pas lire avec son par défaut |
| P2 | Analytics non instrumentés | Ajouter les événements listés dans les fiches |
| P2 | États vides de filtres journal | Prévoir un message et un bouton de réinitialisation |

---

## 4. Definition of Ready par composant

Un composant est prêt à être construit ou modifié si :

- [ ] son objectif utilisateur et son émotion cible sont écrits ;
- [ ] ses états (défaut, survol, focus, actif, erreur, vide, succès) sont définis ;
- [ ] ses durées et son comportement avec `prefers-reduced-motion` sont fixés ;
- [ ] son comportement mobile et tactile est décrit ;
- [ ] ses règles d'accessibilité (focus, clavier, aria, contraste) sont connues ;
- [ ] son événement analytics et son indicateur de réussite sont nommés ;
- [ ] ses critères d'acceptation sont testables.

**Prochaine étape recommandée :** outil 3 — checklist Go / No-Go complétée pour LOUATA, puis outil 4 — plan de mesure et d'analytics.
