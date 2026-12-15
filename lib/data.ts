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
  slogan: "Mode africaine moderne, 100% Made in Congo.",
  city: "Brazzaville",
  country: "Congo",
  phone: "+242 06 718 35 35",
  instagram: "https://www.instagram.com/louata_habille/",
  instagramHandle: "@louata_habille",
  address: "Marché Total Bacongo, Brazzaville",
  atelier: "Atelier Poto-Poto (rue Bakoukouyas / av. Marien Ngouabi), Brazzaville",
  founder: "Edouarda Diayoka",
  founded: "2019",
};

const PH = "/photos/louata/";
const img = (src: string): Media => ({ type: "img", src });

export const COLLECTIONS: Collection[] = [
  { slug: "signature", name: "Signature Louata", desc: "Les pièces phares : l'alliance de la tradition africaine et de la modernité." },
  { slug: "femme", name: "Femme", desc: "Robes, ensembles et tenues élégantes pour le quotidien et les occasions." },
  { slug: "homme", name: "Homme", desc: "Des coupes modernes, affirmées et confortables." },
  { slug: "sur-mesure", name: "Sur-mesure", desc: "Une tenue pensée pour vous, de la prise de mesures à la livraison." },
  { slug: "accessoires", name: "Accessoires", desc: "La touche finale qui signe votre tenue." },
];

const D_STD = ["Confection soignée, Made in Congo", "Disponible à Brazzaville (retrait atelier / livraison)", "Retouches possibles à l'atelier"];
const D_MESURE = ["Pièce réalisée sur mesure", "Prise de mesures à l'atelier ou sur rendez-vous", "Délai et devis confirmés par WhatsApp"];

export const PRODUCTS: Product[] = [
  { slug: "robe-signature", name: "Robe Signature", coll: "signature", cat: "vetement", images: [PH + "robe.jpg", PH + "fondatrice.jpg"], price: 35000, tag: "Signature", sizes: ["S", "M", "L", "XL", "Sur mesure"], desc: "Robe élégante qui marie coupe moderne et touche africaine, pensée pour le bureau comme pour les occasions.", details: D_STD },
  { slug: "ensemble-tailleur", name: "Ensemble tailleur", coll: "signature", cat: "vetement", images: [PH + "ensemble.jpg", PH + "fondatrice.jpg"], price: 55000, tag: "Populaire", sizes: ["S", "M", "L", "XL", "Sur mesure"], desc: "Tailleur structuré, confortable et raffiné. L'élégance professionnelle sans sacrifier l'identité.", details: D_STD },
  { slug: "robe-pagne-moderne", name: "Robe pagne moderne", coll: "femme", cat: "vetement", images: [PH + "pret-a-porter.jpg", PH + "hero.jpg"], price: 30000, sizes: ["S", "M", "L", "XL", "Sur mesure"], desc: "Le pagne réinventé dans une coupe actuelle, facile à porter au quotidien.", details: D_STD },
  { slug: "jupe-taille-haute", name: "Jupe taille haute", coll: "femme", cat: "vetement", images: [PH + "robe.jpg"], price: 20000, sizes: ["S", "M", "L", "XL", "Sur mesure"], desc: "Jupe taille haute, silhouette flatteuse, finition soignée.", details: D_STD },
  { slug: "ensemble-deux-pieces", name: "Ensemble deux pièces", coll: "femme", cat: "vetement", images: [PH + "ensemble.jpg"], price: 45000, sizes: ["S", "M", "L", "XL", "Sur mesure"], desc: "Haut et bas assortis, à porter ensemble ou séparément.", details: D_STD },
  { slug: "chemise-homme", name: "Chemise homme", coll: "homme", cat: "vetement", images: [PH + "homme.jpg"], price: 25000, sizes: ["M", "L", "XL", "XXL", "Sur mesure"], desc: "Chemise à la coupe moderne, détail africain discret. Confort et caractère.", details: D_STD },
  { slug: "ensemble-homme", name: "Ensemble homme", coll: "homme", cat: "vetement", images: [PH + "homme.jpg", PH + "atelier.jpg"], price: 50000, sizes: ["M", "L", "XL", "XXL", "Sur mesure"], desc: "Ensemble coordonné pour un style affirmé, du quotidien aux grandes occasions.", details: D_STD },
  { slug: "tenue-sur-mesure", name: "Tenue sur-mesure", coll: "sur-mesure", cat: "vetement", images: [PH + "sur-mesure.jpg", PH + "atelier.jpg"], price: 40000, tag: "Sur commande", sizes: ["Sur mesure"], desc: "Votre tenue, vos mesures, votre tissu. On conçoit la pièce qui vous ressemble.", details: D_MESURE },
  { slug: "tenue-ceremonie", name: "Tenue de cérémonie", coll: "sur-mesure", cat: "vetement", images: [PH + "hero.jpg", PH + "fondatrice.jpg"], price: 75000, tag: "Sur commande", sizes: ["Sur mesure"], desc: "Mariage, sortie officielle, événement : une tenue unique qui marque les esprits.", details: D_MESURE },
  { slug: "retouche-ajustement", name: "Retouche & ajustement", coll: "sur-mesure", cat: "vetement", images: [PH + "retouches.jpg"], price: 5000, tag: "Service", sizes: ["Sur mesure"], desc: "Ajustement, reprise ou retouche sur vos tenues Louata (et autres selon demande).", details: ["Diagnostic à l'atelier", "Délai selon la retouche", "Tarif confirmé après évaluation"] },
  { slug: "accessoire-tissu", name: "Accessoire en tissu", coll: "accessoires", cat: "accessoire", images: [PH + "accessoire.jpg"], price: 8000, sizes: ["Unique"], desc: "Accessoire assorti (foulard/turban/pochette) pour signer la tenue.", details: D_STD },
  { slug: "coffret-cadeau", name: "Coffret cadeau", coll: "accessoires", cat: "accessoire", images: [PH + "accessoire.jpg", PH + "pret-a-porter.jpg"], price: 15000, sizes: ["Unique"], desc: "Un assortiment d'accessoires, prêt à offrir.", details: D_STD },
];

export const EVENTS: NkEvent[] = [];

export const HERO_CLIPS: [string, string][] = [];
export const HERO_SLIDES: [string, string][] = [
  [PH + "fondatrice.jpg", "Edouarda Diayoka — fondatrice"],
  [PH + "hero.jpg", "Signature Louata"],
  [PH + "ensemble.jpg", "Tradition & modernité"],
  [PH + "pret-a-porter.jpg", "Prêt-à-porter"],
  [PH + "atelier.jpg", "L'atelier"],
];
export const FEATURED = ["robe-signature", "ensemble-tailleur", "robe-pagne-moderne", "chemise-homme", "tenue-sur-mesure", "accessoire-tissu"];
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
  { src: PH + "fondatrice.jpg", w: 865, h: 722, g: "LOUATA" },
  { src: PH + "hero.jpg", w: 1200, h: 1500, g: "Signature" },
  { src: PH + "ensemble.jpg", w: 1000, h: 1250, g: "Femme" },
  { src: PH + "pret-a-porter.jpg", w: 1000, h: 1250, g: "Prêt-à-porter" },
  { src: PH + "robe.jpg", w: 1000, h: 1250, g: "Femme" },
  { src: PH + "homme.jpg", w: 1000, h: 1250, g: "Homme" },
  { src: PH + "sur-mesure.jpg", w: 1000, h: 1250, g: "Sur-mesure" },
  { src: PH + "atelier.jpg", w: 1200, h: 900, g: "L'atelier" },
  { src: PH + "accessoire.jpg", w: 1000, h: 1250, g: "Accessoires" },
];
