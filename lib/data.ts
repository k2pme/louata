// Données du site LOUATA (maquette).
// Photos : provisoires/placeholders + photo presse ACI. À remplacer par les visuels officiels LOUATA.

export type Media = { type: "img" | "video"; src: string; poster?: string };
export type Category = "vetement" | "accessoire";

export type Product = {
  slug: string;
  name: string;
  coll: string;
  cat: Category;
  images: string[];
  price: number; // FCFA
  tag?: string;
  sizes: string[];
  desc: string;
  details: string[];
};

export type Service = {
  slug: string;
  name: string;
  tag: string;
  price: number; // FCFA — à partir de
  images: string[];
  desc: string;
  details: string[];
};

export type Collection = { slug: string; name: string; desc: string };

export type NkEvent = {
  slug: string;
  name: string;
  date: string;
  place?: string;
  desc: string;
  long: string;
  cover: Media;
  media: Media[];
  products: string[];
};

export type LookItem = { src: string; w: number; h: number; g: string };

export const RATE_CAD = 440;
export const WHATSAPP = "242067183535";
export const WA_LINK = `https://wa.me/${WHATSAPP}`;
export const BRAND = {
  name: "LOUATA",
  legal: "LOUATA",
  tagline: "La lumière qui se porte.",
  promise: "L'excellence par des mains africaines.",
  slogan: "Mode africaine moderne, 100% Made in Congo.",
  city: "Brazzaville",
  country: "Congo",
  phone: "+242 06 718 35 35",
  instagram: "https://www.instagram.com/louata_la_boutique/",
  instagramHandle: "@louata_la_boutique",
  facebook: "https://www.facebook.com/louatahabille",
  address: "Marché Total Bacongo, Brazzaville",
  atelier: "Atelier Poto-Poto (rue Bakoukouyas / av. Marien Ngouabi), Brazzaville",
  founder: "Edouarda Diayoka",
  founded: "2019",
};

const O = "/photos/louata/officiel/";
const EV = O;
const img = (src: string): Media => ({ type: "img", src });

export const COLLECTIONS: Collection[] = [
  { slug: "signature", name: "Signature Louata", desc: "Les pièces phares : l'alliance de la tradition africaine et de la modernité." },
  { slug: "femme", name: "Femme", desc: "Robes, ensembles et tenues élégantes pour le quotidien et les occasions." },
  { slug: "homme", name: "Homme", desc: "Des coupes modernes, affirmées et confortables." },
  { slug: "accessoires", name: "Accessoires", desc: "La touche finale qui signe votre tenue." },
];

const D_STD = ["Confection soignée, Made in Congo", "Disponible à Brazzaville (retrait atelier / livraison)", "Retouches possibles à l'atelier"];
const D_MESURE = ["Pièce réalisée sur mesure", "Prise de mesures à l'atelier ou sur rendez-vous", "Délai et devis confirmés par WhatsApp"];

export const PRODUCTS: Product[] = [
  { slug: "robe-signature", name: "Robe Perles", coll: "signature", cat: "vetement", images: [O + "robe-perles-1.jpg", O + "robe-perles-2.jpg"], price: 35000, tag: "Signature", sizes: ["S", "M", "L", "XL"], desc: "Robe longue à la coupe élégante et au motif perlé, pensée pour le bureau comme pour les grandes occasions.", details: D_STD },
  { slug: "ensemble-tailleur", name: "Ensemble corporate en adiré", coll: "signature", cat: "vetement", images: [O + "ensemble-corporate-1.jpg", O + "ensemble-corporate-2.jpg", O + "ensemble-corporate-3.jpg", O + "ensemble-corporate-4.jpg"], price: 55000, tag: "Populaire", sizes: ["S", "M", "L", "XL"], desc: "Ensemble structuré en adiré, confortable et raffiné. L'élégance professionnelle sans sacrifier l'identité.", details: D_STD },
  { slug: "robe-pagne-moderne", name: "Robe fleurie", coll: "femme", cat: "vetement", images: [O + "robe-fleurie-1.jpg", O + "robe-fleurie-2.jpg", O + "robe-fleurie-3.jpg"], price: 30000, sizes: ["S", "M", "L", "XL"], desc: "Robe fleurie à la coupe actuelle, fluide et lumineuse, facile à porter au quotidien comme en cérémonie.", details: D_STD },
  { slug: "jupe-taille-haute", name: "Robe noire élégante", coll: "femme", cat: "vetement", images: [O + "robe-noire-1.jpg", O + "robe-noire-2.jpg"], price: 20000, sizes: ["S", "M", "L", "XL"], desc: "Silhouette intemporelle et finition soignée : la pièce noire qui traverse les saisons.", details: D_STD },
  { slug: "ensemble-deux-pieces", name: "Ensemble deux pièces rose", coll: "femme", cat: "vetement", images: [O + "ensemble-rose-1.jpg", O + "ensemble-rose-2.jpg"], price: 45000, sizes: ["S", "M", "L", "XL"], desc: "Haut et bas assortis dans un rose éclatant, à porter ensemble ou séparément.", details: D_STD },
  { slug: "chemise-homme", name: "Chemise homme rayée", coll: "homme", cat: "vetement", images: [O + "homme-rayures-1.jpg", O + "homme-rayures-2.jpg"], price: 25000, sizes: ["M", "L", "XL", "XXL"], desc: "Chemise à la coupe moderne, motif rayé affirmé. Confort et caractère pour le bureau comme pour la ville.", details: D_STD },
  { slug: "ensemble-homme", name: "Ensemble homme", coll: "homme", cat: "vetement", images: [O + "homme-blanc-1.jpg", O + "homme-blanc-2.jpg", O + "homme-noir.jpg"], price: 50000, sizes: ["M", "L", "XL", "XXL"], desc: "Ensemble coordonné pour un style affirmé, du quotidien aux grandes occasions.", details: D_STD },
  { slug: "accessoire-tissu", name: "Parure & accessoires", coll: "accessoires", cat: "accessoire", images: [O + "accessoire-jiwe-1.jpg", O + "accessoire-jiwe-3.jpg", O + "accessoire-sacs.jpg"], price: 8000, sizes: ["Unique"], desc: "Parures, pochettes et sacs en tissu pour signer votre tenue.", details: D_STD },
  { slug: "coffret-cadeau", name: "Coffret cadeau", coll: "accessoires", cat: "accessoire", images: [O + "accessoire-sacs.jpg", O + "accessoire-jiwe-2.jpg"], price: 15000, sizes: ["Unique"], desc: "Un assortiment d'accessoires et de sacs en tissu, prêt à offrir.", details: D_STD },
];

// Les services de l'atelier : ils ne sont pas vendus dans la boutique,
// mais sur rendez-vous / devis via la page Sur-mesure et WhatsApp.
export const SERVICES: Service[] = [
  { slug: "tenue-sur-mesure", name: "Tenue sur-mesure", tag: "Sur devis", price: 40000, images: [O + "look-dore.jpg", O + "robe-perles-2.jpg"], desc: "Votre tenue, vos mesures, votre tissu. On conçoit la pièce qui vous ressemble.", details: D_MESURE },
  { slug: "tenue-ceremonie", name: "Tenue de cérémonie", tag: "Sur devis", price: 75000, images: [O + "defile-1.jpg", O + "defile-2.jpg", O + "robe-fleurie-1.jpg"], desc: "Mariage, sortie officielle, événement : une tenue unique qui marque les esprits.", details: D_MESURE },
  { slug: "retouche-ajustement", name: "Retouche & ajustement", tag: "Service atelier", price: 5000, images: [O + "evenement-10.jpg", O + "evenement-09.jpg"], desc: "Ajustement, reprise ou retouche sur vos tenues Louata (et autres selon demande).", details: ["Diagnostic à l'atelier", "Délai selon la retouche", "Tarif confirmé après évaluation"] },
];

export const EVENTS: NkEvent[] = [
  {
    slug: "brunch-louata-2026",
    name: "Brunch Louata — Atelier créatif",
    date: "28 novembre 2026",
    place: "Brazzaville",
    desc: "Perlage, peinture et mode : une journée créative pour se rencontrer, créer et célébrer l'esprit Louata.",
    long: "Première édition de l'Expérience Louata : un brunch-atelier autour du perlage et de la peinture, ouvert à toutes et à tous. Au programme : créativité, partage, belles découvertes et offres Black Friday. Une parenthèse pour prendre soin de soi, nourrir son âme et repartir avec une création personnelle.",
    cover: img(EV + "evenement-06.jpg"),
    media: [
      img(EV + "flyer-brunch.jpg"),
      img(EV + "evenement-02.jpg"),
      img(EV + "evenement-04.jpg"),
      img(EV + "evenement-05.jpg"),
      img(EV + "evenement-06.jpg"),
      img(EV + "evenement-07.jpg"),
      img(EV + "evenement-08.jpg"),
      img(EV + "evenement-09.jpg"),
      img(EV + "evenement-10.jpg"),
      img(EV + "evenement-11.jpg"),
      img(EV + "evenement-17.jpg"),
      img(EV + "evenement-18.jpg"),
      img(EV + "look-dore.jpg"),
    ],
    products: ["robe-pagne-moderne", "ensemble-tailleur", "accessoire-tissu"],
  },
  {
    slug: "alignement-interieur",
    name: "La Maison Louata — Alignement Intérieur",
    date: "2026",
    place: "Brazzaville",
    desc: "Première édition : un moment unique pour se reconnecter à soi, révéler son énergie et exprimer pleinement son identité.",
    long: "Votre âme définit votre style. Et si le vrai style commençait de l'intérieur ? La Maison Louata présente la première édition d'Alignement Intérieur, une expérience signée LOUATA pour se reconnecter à soi, révéler son énergie et exprimer pleinement son identité. Parce que lorsque l'âme est alignée, tout devient plus vrai, plus beau, plus puissant.",
    cover: img(EV + "flyer-alignement.jpg"),
    media: [
      img(EV + "flyer-alignement.jpg"),
      img(O + "robe-fleurie-1.jpg"),
      img(O + "robe-noire-1.jpg"),
      img(O + "ensemble-corporate-1.jpg"),
    ],
    products: ["robe-signature", "robe-pagne-moderne"],
  },
];

export const HERO_CLIPS: [string, string][] = [];
export const HERO_SLIDES: [string, string][] = [
  [O + "robe-perles-1.jpg", "Robe Perles — Signature Louata"],
  [O + "robe-fleurie-1.jpg", "Robe fleurie — Collection femme"],
  [O + "ensemble-corporate-2.jpg", "Ensemble corporate en adiré"],
  [O + "ensemble-rose-1.jpg", "Ensemble deux pièces"],
  [O + "homme-rayures-2.jpg", "Chemise homme rayée"],
];
// Visuels dédiés à la photo secondaire du collage : volontairement distincts des slides principaux.
export const HERO_SIDE_SLIDES: [string, string][] = [
  [O + "look-dore.jpg", "Look doré — Sur-mesure"],
  [O + "robe-noire-2.jpg", "Robe noire — Collection femme"],
  [O + "defile-2.jpg", "Défilé Louata — Cérémonie"],
  [O + "accessoire-jiwe-2.jpg", "Parure ORIGINE — Accessoires"],
];
export const FEATURED = ["robe-signature", "ensemble-tailleur", "robe-pagne-moderne", "chemise-homme", "ensemble-deux-pieces", "accessoire-tissu"];
export const CONJ: [string, string][] = [
  ["Je", "rayonne"],
  ["Tu", "rayonnes"],
  ["Elle", "rayonne"],
  ["Nous", "rayonnons"],
  ["Vous", "rayonnez"],
  ["Ils", "rayonnent"],
];

export const SHIPPING = {
  bzv: { label: "Brazzaville", fee: 2000 },
  pnr: { label: "Pointe-Noire", fee: 3500 },
  pickup: { label: "Retrait atelier (Poto-Poto)", fee: 0 },
} as const;
export type Zone = keyof typeof SHIPPING;

export const collectionBySlug = (s: string) => COLLECTIONS.find(c => c.slug === s);
export const productBySlug = (s: string) => PRODUCTS.find(p => p.slug === s);
export const serviceBySlug = (s: string) => SERVICES.find(x => x.slug === s);
export const eventBySlug = (s: string) => EVENTS.find(e => e.slug === s);
export const eventsForProduct = (s: string) => EVENTS.filter(e => e.products.includes(s));

export function similarProducts(p: Product, n = 4): Product[] {
  const same = PRODUCTS.filter(x => x.slug !== p.slug && x.coll === p.coll);
  const cat = PRODUCTS.filter(x => x.slug !== p.slug && x.coll !== p.coll && x.cat === p.cat);
  return [...same, ...cat].slice(0, n);
}
export function completeTheLook(p: Product, n = 4): Product[] {
  return PRODUCTS.filter(x => x.slug !== p.slug && x.cat !== p.cat).slice(0, n);
}
export const LOOKBOOK: LookItem[] = [
  { src: O + "robe-perles-1.jpg", w: 1350, h: 1800, g: "Signature — Robe Perles" },
  { src: O + "robe-fleurie-1.jpg", w: 1350, h: 1800, g: "Femme — Robe fleurie" },
  { src: O + "ensemble-corporate-1.jpg", w: 1440, h: 1800, g: "Signature — Ensemble corporate" },
  { src: O + "homme-rayures-1.jpg", w: 1441, h: 1800, g: "Homme — Chemise rayée" },
  { src: O + "ensemble-rose-1.jpg", w: 1440, h: 1800, g: "Femme — Ensemble rose" },
  { src: O + "robe-noire-1.jpg", w: 1012, h: 1800, g: "Femme — Robe noire" },
  { src: O + "accessoire-jiwe-1.jpg", w: 1440, h: 1800, g: "Accessoires — Parure ORIGINE" },
  { src: O + "defile-1.jpg", w: 1440, h: 1800, g: "Cérémonie — Défilé" },
  { src: O + "homme-blanc-1.jpg", w: 1440, h: 1800, g: "Homme — Ensemble blanc" },
  { src: O + "robe-perles-2.jpg", w: 1350, h: 1800, g: "Signature — Robe Perles" },
  { src: O + "robe-fleurie-2.jpg", w: 1350, h: 1800, g: "Femme — Robe fleurie" },
  { src: O + "ensemble-corporate-2.jpg", w: 1440, h: 1800, g: "Signature — Ensemble corporate" },
  { src: O + "homme-rayures-2.jpg", w: 1441, h: 1800, g: "Homme — Chemise rayée" },
  { src: O + "ensemble-rose-2.jpg", w: 1439, h: 1800, g: "Femme — Ensemble rose" },
  { src: O + "robe-noire-2.jpg", w: 1440, h: 1800, g: "Femme — Robe noire" },
  { src: O + "accessoire-jiwe-2.jpg", w: 1440, h: 1800, g: "Accessoires — Parure ORIGINE" },
  { src: O + "defile-2.jpg", w: 1440, h: 1799, g: "Cérémonie — Défilé" },
  { src: O + "homme-blanc-2.jpg", w: 1440, h: 1795, g: "Homme — Ensemble blanc" },
  { src: O + "ensemble-corporate-3.jpg", w: 1440, h: 1800, g: "Signature — Ensemble corporate" },
  { src: O + "robe-fleurie-3.jpg", w: 1350, h: 1800, g: "Femme — Robe fleurie" },
  { src: O + "accessoire-sacs.jpg", w: 1456, h: 1104, g: "Accessoires — Sacs en tissu" },
  { src: O + "couple-tradition-1.jpg", w: 1200, h: 1500, g: "Cérémonie — Couple en tenues Louata" },
  { src: O + "look-dore.jpg", w: 1350, h: 1800, g: "Sur-mesure — Look doré" },
  { src: O + "homme-noir.jpg", w: 1526, h: 1526, g: "Homme — Tenue noire" },
  { src: O + "accessoire-jiwe-3.jpg", w: 1440, h: 1800, g: "Accessoires — Parure ORIGINE" },
  { src: O + "evenement-06.jpg", w: 1350, h: 1800, g: "Événements — Brunch Louata" },
  { src: O + "evenement-09.jpg", w: 1350, h: 1800, g: "Événements — Atelier créatif" },
  { src: O + "evenement-10.jpg", w: 1350, h: 1800, g: "Atelier — Perlage" },
  { src: O + "evenement-18.jpg", w: 1350, h: 1800, g: "Événements — Brunch Louata" },
  { src: O + "ensemble-corporate-4.jpg", w: 1440, h: 1800, g: "Signature — Ensemble corporate" },
];
