// Contenus officiels LOUATA — 50 publications Instagram (@louata_la_boutique et coauteurs).
// Source : https://www.instagram.com/louata_la_boutique/ — données relevées le 22 décembre 2026.
// Images : public/photos/louata/social/ (covers) et public/photos/louata/officiel/ (sélection site).

export type SocialCategory = "Événement" | "Collection" | "Atelier" | "Marque" | "Collaboration" | "Solidarité" | "Conseil style";

export type SocialPost = {
  id: string;
  date: string;
  title: string;
  caption: string;
  type: "photo" | "carrousel" | "reel";
  category: SocialCategory;
  tags: string[];
  url: string;
  cover: string;
  author: string;
  coauthors: string[];
  likes: number | null;
  comments: number | null;
  event?: string;
  featured?: boolean;
};

export const SOCIAL_POSTS: SocialPost[] = [
  {
    "id": "DgaVyyljX18",
    "date": "2026-12-01",
    "title": "Brunch Louata — les coulisses en images",
    "caption": "",
    "type": "carrousel",
    "category": "Événement",
    "tags": [
      "événement",
      "brunch",
      "atelier créatif",
      "black friday"
    ],
    "url": "https://www.instagram.com/p/DgaVyyljX18/",
    "cover": "/photos/louata/social/01-DgaVyyljX18.jpg",
    "author": "louata_la_boutique",
    "coauthors": [],
    "likes": 26,
    "comments": 0,
    "event": "brunch-louata-2026",
    "featured": true
  },
  {
    "id": "DgZuB6dtqMD",
    "date": "2026-12-01",
    "title": "Merci pour cette première expérience Louata",
    "caption": "Merci à celles et ceux qui ont rendu ce moment possible \n\n#Expérience Louata  #modeafricaine #osezlouata",
    "type": "reel",
    "category": "Événement",
    "tags": [
      "événement",
      "brunch",
      "remerciements"
    ],
    "url": "https://www.instagram.com/p/DgZuB6dtqMD/",
    "cover": "/photos/louata/social/02-DgZuB6dtqMD.jpg",
    "author": "louata_la_boutique",
    "coauthors": [
      "maison_louata"
    ],
    "likes": 40,
    "comments": 0,
    "event": "brunch-louata-2026",
    "featured": true
  },
  {
    "id": "Dfr7KSZNX-g",
    "date": "2026-11-13",
    "title": "Brunch Louata : dernières places pour le 28",
    "caption": "Notre rendez vous pour ce 28 est pris \n\nLe compte à rebours a donc commencer \n\nPlus que 10 places disponibles afin de boucler la liste \n\nQui n’a pas encore son ticket ?",
    "type": "reel",
    "category": "Événement",
    "tags": [
      "événement",
      "brunch",
      "places"
    ],
    "url": "https://www.instagram.com/p/Dfr7KSZNX-g/",
    "cover": "/photos/louata/social/03-Dfr7KSZNX-g.jpg",
    "author": "louata_la_boutique",
    "coauthors": [
      "edouardadiayoka"
    ],
    "likes": 52,
    "comments": 0,
    "event": "brunch-louata-2026"
  },
  {
    "id": "Dfppq0kDLAW",
    "date": "2026-11-12",
    "title": "ORIGINE — la parure qui traverse le temps",
    "caption": "ORIGINE est cette pièce que l’on aime porter et reporter, sans se lasser. ✨\n\nLe set est toujours disponible ! Pour passer commande, écrivez-nous directement en message privé.\n\nMuse: @joanna_nmz \nOutfit : @maison_louata \n.\n.\n.\n#jiwecollections #bijoux #argent925 #bijouxafricains #origine",
    "type": "carrousel",
    "category": "Collaboration",
    "tags": [
      "collaboration",
      "jiwe collections",
      "accessoires",
      "bijoux"
    ],
    "url": "https://www.instagram.com/p/Dfppq0kDLAW/",
    "cover": "/photos/louata/social/04-Dfppq0kDLAW.jpg",
    "author": "jiwecollections",
    "coauthors": [
      "louata_la_boutique",
      "maison_louata"
    ],
    "likes": 3,
    "comments": 0
  },
  {
    "id": "Dfg48xhNXVt",
    "date": "2026-11-09",
    "title": "Programme du Brunch Louata",
    "caption": "Trouvez ici les détails de notre moment créatif \n\n#brunch #louata #blackfriday",
    "type": "photo",
    "category": "Événement",
    "tags": [
      "événement",
      "brunch",
      "programme",
      "flyer"
    ],
    "url": "https://www.instagram.com/p/Dfg48xhNXVt/",
    "cover": "/photos/louata/social/05-Dfg48xhNXVt.jpg",
    "author": "louata_la_boutique",
    "coauthors": [],
    "likes": 18,
    "comments": 0,
    "event": "brunch-louata-2026"
  },
  {
    "id": "DfRR6-etglI",
    "date": "2026-11-03",
    "title": "Brunch Louata : perlage ou peinture ?",
    "caption": "Et si vous veniez…\n\nRencontrer de nouvelles personnes et faire de belles découvertes ?\nDonner libre cours à votre créativité ?\nVous offrir une parenthèse pour prendre soin de vous et nourrir votre âme ?\n\nAlors, dites-nous : team perlage ou team peinture ?\n\nUne chose est sûre, ce moment est une invitation à créer, à partager et surtout à vous faire plaisir.\n\nRendez-vous ce 28 novembre \n\n#event #creativity #louata",
    "type": "photo",
    "category": "Événement",
    "tags": [
      "événement",
      "brunch",
      "créativité"
    ],
    "url": "https://www.instagram.com/p/DfRR6-etglI/",
    "cover": "/photos/louata/social/06-DfRR6-etglI.jpg",
    "author": "louata_la_boutique",
    "coauthors": [],
    "likes": 13,
    "comments": 0,
    "event": "brunch-louata-2026"
  },
  {
    "id": "DfCMGdGNA_a",
    "date": "2026-10-28",
    "title": "Atelier créatif : les détails",
    "caption": "Il fallait bien un peu plus de détails \n\n#atelier #event #osezlouata",
    "type": "reel",
    "category": "Événement",
    "tags": [
      "événement",
      "atelier",
      "coulisses"
    ],
    "url": "https://www.instagram.com/p/DfCMGdGNA_a/",
    "cover": "/photos/louata/social/07-DfCMGdGNA_a.jpg",
    "author": "louata_la_boutique",
    "coauthors": [],
    "likes": 66,
    "comments": 4,
    "event": "brunch-louata-2026"
  },
  {
    "id": "De20DypiBj4",
    "date": "2026-10-24",
    "title": "La robe Perles, nouvelle collection",
    "caption": "Avez vous déjà pris le temps de découvrir perles ?\n#robe #prêtaporter",
    "type": "carrousel",
    "category": "Collection",
    "tags": [
      "collection",
      "robe",
      "perles",
      "prêt-à-porter"
    ],
    "url": "https://www.instagram.com/p/De20DypiBj4/",
    "cover": "/photos/louata/social/08-De20DypiBj4.jpg",
    "author": "louata_la_boutique",
    "coauthors": [],
    "likes": 79,
    "comments": 2,
    "featured": true
  },
  {
    "id": "DezL8oBtOro",
    "date": "2026-10-22",
    "title": "Rendez-vous le 28 novembre",
    "caption": "Nous vous avons promis un premier événement ? Alors nous avons déjà une date et lieu \n\nUne  seule question , qui se joindra à nous ?\n\n#louata #event #blakfriday",
    "type": "reel",
    "category": "Événement",
    "tags": [
      "événement",
      "brunch",
      "annonce"
    ],
    "url": "https://www.instagram.com/p/DezL8oBtOro/",
    "cover": "/photos/louata/social/09-DezL8oBtOro.jpg",
    "author": "louata_la_boutique",
    "coauthors": [
      "edouardadiayoka"
    ],
    "likes": 133,
    "comments": 18,
    "event": "brunch-louata-2026"
  },
  {
    "id": "DeMYskMNgaJ",
    "date": "2026-10-07",
    "title": "Nouvelle saison, nouvelle collection : la robe Perles",
    "caption": "Nouvelle saison , nouvelle collection \n\nDécouvrons ensemble la robe perles.",
    "type": "reel",
    "category": "Collection",
    "tags": [
      "collection",
      "robe",
      "perles"
    ],
    "url": "https://www.instagram.com/p/DeMYskMNgaJ/",
    "cover": "/photos/louata/social/10-DeMYskMNgaJ.jpg",
    "author": "louata_la_boutique",
    "coauthors": [
      "madame_doriane_officiel"
    ],
    "likes": 110,
    "comments": 12
  },
  {
    "id": "DeJKjntt4HL",
    "date": "2026-10-06",
    "title": "Êtes-vous déjà passé chez Louata ?",
    "caption": "Dites nous vrai , êtes vous déjà passé chez nous ? Si non pourquoi? \n\n#pretaporter #femmes #242congobrazzaville🇨🇬🇨🇬🇨🇬🇨🇬 #couture",
    "type": "reel",
    "category": "Marque",
    "tags": [
      "marque",
      "boutique"
    ],
    "url": "https://www.instagram.com/p/DeJKjntt4HL/",
    "cover": "/photos/louata/social/11-DeJKjntt4HL.jpg",
    "author": "louata_la_boutique",
    "coauthors": [],
    "likes": 26,
    "comments": 2
  },
  {
    "id": "Dd89dkqNBVt",
    "date": "2026-10-01",
    "title": "Qui sommes-nous ? Où nous trouver ?",
    "caption": "Vous vous posez ces questions? \n\nQui sommes nous ?\nOu nous trouver ? \nQue proposons nous? \n\n#couture #pagne #242congobrazzaville🇨🇬🇨🇬🇨🇬🇨🇬 #madeincongo🇨🇬",
    "type": "reel",
    "category": "Marque",
    "tags": [
      "marque",
      "made in congo",
      "brazzaville"
    ],
    "url": "https://www.instagram.com/p/Dd89dkqNBVt/",
    "cover": "/photos/louata/social/12-Dd89dkqNBVt.jpg",
    "author": "louata_la_boutique",
    "coauthors": [
      "maison_louata"
    ],
    "likes": 39,
    "comments": 2
  },
  {
    "id": "DdDkOnzjcPM",
    "date": "2026-09-09",
    "title": "Mercia — la référence de la maison",
    "caption": "Référence : mercia \n\n#madeincongobrazzaville #robe",
    "type": "carrousel",
    "category": "Collection",
    "tags": [
      "collection",
      "robe",
      "mercia"
    ],
    "url": "https://www.instagram.com/p/DdDkOnzjcPM/",
    "cover": "/photos/louata/social/13-DdDkOnzjcPM.jpg",
    "author": "louata_la_boutique",
    "coauthors": [],
    "likes": 19,
    "comments": 0
  },
  {
    "id": "DcTrsDwosth",
    "date": "2026-08-21",
    "title": "L’univers Maison Louata",
    "caption": "",
    "type": "photo",
    "category": "Marque",
    "tags": [
      "marque",
      "maison louata"
    ],
    "url": "https://www.instagram.com/p/DcTrsDwosth/",
    "cover": "/photos/louata/social/14-DcTrsDwosth.jpg",
    "author": "maison_louata",
    "coauthors": [
      "louata_la_boutique"
    ],
    "likes": 31,
    "comments": 0
  },
  {
    "id": "DbxtDGsoIp7",
    "date": "2026-08-08",
    "title": "Découvrez l’atelier Maison Louata",
    "caption": "Découvrez nous .\n\n#atelierdecouture #louata #modeafrique #madeincongo",
    "type": "reel",
    "category": "Atelier",
    "tags": [
      "atelier",
      "maison louata",
      "coulisses"
    ],
    "url": "https://www.instagram.com/p/DbxtDGsoIp7/",
    "cover": "/photos/louata/social/15-DbxtDGsoIp7.jpg",
    "author": "maison_louata",
    "coauthors": [
      "louata_la_boutique"
    ],
    "likes": 54,
    "comments": 0
  },
  {
    "id": "DbSkYGPt4WK",
    "date": "2026-07-27",
    "title": "Restockage de la collection",
    "caption": "Restockage. #osezlouata #modeafricaine #mode",
    "type": "reel",
    "category": "Collection",
    "tags": [
      "collection",
      "restock"
    ],
    "url": "https://www.instagram.com/p/DbSkYGPt4WK/",
    "cover": "/photos/louata/social/16-DbSkYGPt4WK.jpg",
    "author": "louata_la_boutique",
    "coauthors": [],
    "likes": 23,
    "comments": 0
  },
  {
    "id": "DaTg9PdNE4L",
    "date": "2026-07-02",
    "title": "Louata recrute — rejoignez la maison de couture",
    "caption": "Vous êtes passionné de mode ? \n\nEt si vous rejoignez notre maison de couture ?",
    "type": "photo",
    "category": "Atelier",
    "tags": [
      "atelier",
      "recrutement",
      "emploi"
    ],
    "url": "https://www.instagram.com/p/DaTg9PdNE4L/",
    "cover": "/photos/louata/social/17-DaTg9PdNE4L.jpg",
    "author": "louata_la_boutique",
    "coauthors": [
      "maison_louata"
    ],
    "likes": 7,
    "comments": 0
  },
  {
    "id": "DZuO26YN7r1",
    "date": "2026-06-18",
    "title": "Une journée à l’atelier de couture",
    "caption": "Et si aujourd’hui on était ensemble en atelier de couture ?\n\n#madeincongo #couture #louatahabille",
    "type": "reel",
    "category": "Atelier",
    "tags": [
      "atelier",
      "coulisses",
      "couture"
    ],
    "url": "https://www.instagram.com/p/DZuO26YN7r1/",
    "cover": "/photos/louata/social/18-DZuO26YN7r1.jpg",
    "author": "louata_la_boutique",
    "coauthors": [
      "maison_louata"
    ],
    "likes": 25,
    "comments": 0
  },
  {
    "id": "DZpC7aAtXtQ",
    "date": "2026-06-16",
    "title": "Mariages et cérémonies : l’atelier de certitude",
    "caption": "Encore plus beau.\nEncore plus grand.\nEncore plus présent.\n\nCette saison, Louata s’impose comme votre atelier de certitude pour les mariages, les célébrations et les moments qui comptent.\n\nDu sur-mesure au prêt-à-porter, nous créons des pièces pensées pour vous accompagner avec élégance, ici comme pendant vos vacances.\n\nDans les semaines à venir, nous vous dévoilerons nos nouvelles créations, nos coulisses, et un projet qui nous tient particulièrement à cœur : notre tout premier événement culturel.\n\nL’histoire continue.\nEt vous en faites partie.\n\n#modeafricaine #madeincongo",
    "type": "reel",
    "category": "Atelier",
    "tags": [
      "sur-mesure",
      "mariage",
      "cérémonie"
    ],
    "url": "https://www.instagram.com/p/DZpC7aAtXtQ/",
    "cover": "/photos/louata/social/19-DZpC7aAtXtQ.jpg",
    "author": "louata_la_boutique",
    "coauthors": [
      "maison_louata"
    ],
    "likes": 47,
    "comments": 0,
    "featured": true
  },
  {
    "id": "DZf2j4rCJpS",
    "date": "2026-06-12",
    "title": "Mariage : acte 1 — la robe fleurie",
    "caption": "Acte 1🌺\n\n👗@maison_louata  @louata_la_boutique \n#love #wedding #outfitoftheday",
    "type": "carrousel",
    "category": "Collaboration",
    "tags": [
      "collaboration",
      "mariage",
      "robe",
      "annethly"
    ],
    "url": "https://www.instagram.com/p/DZf2j4rCJpS/",
    "cover": "/photos/louata/social/20-DZf2j4rCJpS.jpg",
    "author": "annethly",
    "coauthors": [
      "louata_la_boutique",
      "maison_louata"
    ],
    "likes": 3,
    "comments": 25,
    "featured": true
  },
  {
    "id": "DZMzhmkNlWX",
    "date": "2026-06-05",
    "title": "La chemise homme qui fait la différence",
    "caption": "La chemise qui fait la différence.\nPour le bureau, un rendez-vous ou une sortie, nos chemises homme allient confort, élégance et caractère.\n\nDisponibles dès maintenant en boutique.\n\n#LouataConcept #ChemiseHomme #StyleHomme #FashionAfricaine #ModePremium",
    "type": "reel",
    "category": "Collection",
    "tags": [
      "collection",
      "homme",
      "chemise"
    ],
    "url": "https://www.instagram.com/p/DZMzhmkNlWX/",
    "cover": "/photos/louata/social/21-DZMzhmkNlWX.jpg",
    "author": "louata_la_boutique",
    "coauthors": [],
    "likes": 20,
    "comments": 0
  },
  {
    "id": "DYyy14VtTZv",
    "date": "2026-05-26",
    "title": "Le style a une adresse à Brazzaville",
    "caption": "Ici 🇨🇬 le style a une adresse \n\n# madeincongo",
    "type": "reel",
    "category": "Marque",
    "tags": [
      "marque",
      "made in congo",
      "brazzaville"
    ],
    "url": "https://www.instagram.com/p/DYyy14VtTZv/",
    "cover": "/photos/louata/social/22-DYyy14VtTZv.jpg",
    "author": "louata_la_boutique",
    "coauthors": [
      "maison_louata"
    ],
    "likes": 29,
    "comments": 1
  },
  {
    "id": "DYKqSFiDd8u",
    "date": "2026-05-10",
    "title": "La Maison Louata — Alignement Intérieur",
    "caption": "LA MAISON LOUATA — Première Édition \n\nALIGNEMENT INTÉRIEUR\nVotre âme définit votre style.\n\nEt si le vrai style commençait de l’intérieur ?\nUn moment unique pour se reconnecter à soi, révéler son énergie et exprimer pleinement son identité.\n\nParce que lorsque l’âme est alignée,\ntout devient plus vrai, plus beau, plus puissant.\n\n🖤 Une expérience signée LOUATA\n📍 Bientôt plus d’informations\n\n#Louata #AlignementIntérieur #VotreÂmeVotreStyle #Énergie",
    "type": "photo",
    "category": "Événement",
    "tags": [
      "événement",
      "alignement intérieur",
      "maison louata"
    ],
    "url": "https://www.instagram.com/p/DYKqSFiDd8u/",
    "cover": "/photos/louata/social/23-DYKqSFiDd8u.jpg",
    "author": "louata_la_boutique",
    "coauthors": [],
    "likes": 16,
    "comments": 0,
    "event": "alignement-interieur",
    "featured": true
  },
  {
    "id": "DYAHGeatVro",
    "date": "2026-05-06",
    "title": "La reine — ensemble prêt-à-porter",
    "caption": "Avez vous pris votre temps pour admirer reine ? \nVotre ensemble disponible en prêt à porter #242congobrazzaville🇨🇬🇨🇬🇨🇬🇨🇬 #madeincongo🇨🇬 #stylistecongolaise #renaissance",
    "type": "reel",
    "category": "Collection",
    "tags": [
      "collection",
      "ensemble",
      "prêt-à-porter"
    ],
    "url": "https://www.instagram.com/p/DYAHGeatVro/",
    "cover": "/photos/louata/social/24-DYAHGeatVro.jpg",
    "author": "louata_la_boutique",
    "coauthors": [],
    "likes": 42,
    "comments": 3
  },
  {
    "id": "DX4YaKrNxkY",
    "date": "2026-05-03",
    "title": "Notre atelier a brûlé, notre force demeure",
    "caption": "Notre atelier a brûlé… mais pas notre force.\nOn revient ensemble, plus soudés, plus déterminés que jamais.\nCe n’est pas la fin, c’est notre nouveau départ.\n\n#renaissance #foenix #résiliance #madeincongo",
    "type": "reel",
    "category": "Marque",
    "tags": [
      "marque",
      "renaissance",
      "résilience"
    ],
    "url": "https://www.instagram.com/p/DX4YaKrNxkY/",
    "cover": "/photos/louata/social/25-DX4YaKrNxkY.jpg",
    "author": "louata_la_boutique",
    "coauthors": [
      "maison_louata",
      "edouardadiayoka"
    ],
    "likes": 117,
    "comments": 8,
    "featured": true
  },
  {
    "id": "DXuhfxeiKMc",
    "date": "2026-04-29",
    "title": "Sur-mesure : un autre niveau de confection",
    "caption": "Vivez un autre niveau de la confection sur mesure #atelierdecouture #couture #modeafricaine #liputa",
    "type": "reel",
    "category": "Atelier",
    "tags": [
      "sur-mesure",
      "atelier",
      "couture"
    ],
    "url": "https://www.instagram.com/p/DXuhfxeiKMc/",
    "cover": "/photos/louata/social/26-DXuhfxeiKMc.jpg",
    "author": "maison_louata",
    "coauthors": [
      "louata_la_boutique"
    ],
    "likes": 33,
    "comments": 0
  },
  {
    "id": "DXtS1N_CMet",
    "date": "2026-04-29",
    "title": "Mercia de retour en stock",
    "caption": "Mercia de retour en stock \n\nCe n’est pas qu’un vêtement c’est une identité \n#",
    "type": "reel",
    "category": "Collection",
    "tags": [
      "collection",
      "restock",
      "mercia"
    ],
    "url": "https://www.instagram.com/p/DXtS1N_CMet/",
    "cover": "/photos/louata/social/27-DXtS1N_CMet.jpg",
    "author": "louata_la_boutique",
    "coauthors": [],
    "likes": 18,
    "comments": 0
  },
  {
    "id": "DXcd8Bfjfx6",
    "date": "2026-04-22",
    "title": "Nouvel ensemble corporate en adiré",
    "caption": "Nouvel ensemble corporate en adiré \nSimple. Élégant. Impactant.\n\nMentionne ta collègue stylée \n\n🛍️ Dispo maintenant — stock limité\n\n☎️ 067183535",
    "type": "carrousel",
    "category": "Collection",
    "tags": [
      "collection",
      "ensemble",
      "corporate",
      "adiré"
    ],
    "url": "https://www.instagram.com/p/DXcd8Bfjfx6/",
    "cover": "/photos/louata/social/28-DXcd8Bfjfx6.jpg",
    "author": "louata_la_boutique",
    "coauthors": [],
    "likes": 34,
    "comments": 1,
    "featured": true
  },
  {
    "id": "DWbiDGgDZVX",
    "date": "2026-03-28",
    "title": "Porter le savoir-faire africain",
    "caption": "Porter le savoir-faire africain c’est respecté les créations, les artisans, le temps de travail, la créativité et les initiatives 👌🏾\n\nPour toutes celles qui incarnent l’élégance et la prestance au quotidien JEN la nouvelle pépite est  dans les rayons de @louata_la_boutique 😉 Bon plan ou Bon plan ? \n\n🎥: @suryasplendeurs \n\n#modeafricaine #nouvellecollection #fashionblogger",
    "type": "reel",
    "category": "Collaboration",
    "tags": [
      "collaboration",
      "andyy vibess",
      "savoir-faire"
    ],
    "url": "https://www.instagram.com/p/DWbiDGgDZVX/",
    "cover": "/photos/louata/social/29-DWbiDGgDZVX.jpg",
    "author": "andyy_vibess",
    "coauthors": [
      "louata_la_boutique"
    ],
    "likes": 100,
    "comments": 12
  },
  {
    "id": "DUxnJCICPLM",
    "date": "2026-02-15",
    "title": "À l’atelier Maison Louata",
    "caption": "#atelierdecouture #louata #ateliercouture",
    "type": "reel",
    "category": "Atelier",
    "tags": [
      "atelier",
      "maison louata",
      "coulisses"
    ],
    "url": "https://www.instagram.com/p/DUxnJCICPLM/",
    "cover": "/photos/louata/social/30-DUxnJCICPLM.jpg",
    "author": "maison_louata",
    "coauthors": [
      "louata_la_boutique"
    ],
    "likes": 48,
    "comments": 5
  },
  {
    "id": "DUeB4hKDnuV",
    "date": "2026-02-07",
    "title": "Saint-Valentin : idées cadeaux made in Congo",
    "caption": "1 marques = 1  idée de cadeau pour la #saintvalentin❤️ \n\nAujourd’hui on est à la maison avec deux marques locales chez qui vous trouverez mes dames des articles fait avec le coeur tout en valorisant le savoir faire des artisans du pays. \nLa marque @liocrussstyledesign avec ces chemises aux détails originaux qui tape à l’œil \nLa marque @louata_la_boutique avec sa touche modernité à l’Africaine. \n\nAlors vous avez trouvé vos idées de cadeaux ???\n#modeafricaine #styleinspiration",
    "type": "reel",
    "category": "Collaboration",
    "tags": [
      "collaboration",
      "saint-valentin",
      "andyy vibess"
    ],
    "url": "https://www.instagram.com/p/DUeB4hKDnuV/",
    "cover": "/photos/louata/social/31-DUeB4hKDnuV.jpg",
    "author": "andyy_vibess",
    "coauthors": [
      "louata_la_boutique",
      "liocrussstyledesign"
    ],
    "likes": 93,
    "comments": 8
  },
  {
    "id": "DPgToVljUCD",
    "date": "2025-10-07",
    "title": "Noël solidaire : des tenues pour l’orphelinat",
    "caption": "Je n’ai pas vraiment les mots… juste merci.\nMerci à ceux qui ont été présents.\nMerci à ceux qui ont donné, partagé, soutenu.\n\nEt un immense merci à ceux qui nous ont prêté leurs mains et sont venus partager les dons de tenues scolaires et de sacs avec les enfants de l’orphelinat.\n\nUn moment fort , empreint d’émotion et de solidarité \n\nCe geste, ce moment, ce sourire… on ne les oubliera pas. ❤️",
    "type": "reel",
    "category": "Solidarité",
    "tags": [
      "solidarité",
      "orphelinat",
      "dons"
    ],
    "url": "https://www.instagram.com/p/DPgToVljUCD/",
    "cover": "/photos/louata/social/32-DPgToVljUCD.jpg",
    "author": "edouardadiayoka",
    "coauthors": [
      "maison_louata",
      "louata_la_boutique"
    ],
    "likes": 36,
    "comments": 1,
    "featured": true
  },
  {
    "id": "DIn0-kJK77i",
    "date": "2025-04-19",
    "title": "L’élégance de la simplicité",
    "caption": "L’élégance de la simplicité\n\n#congokinshasa #femme",
    "type": "carrousel",
    "category": "Collection",
    "tags": [
      "collection",
      "robe",
      "élégance"
    ],
    "url": "https://www.instagram.com/p/DIn0-kJK77i/",
    "cover": "/photos/louata/social/33-DIn0-kJK77i.jpg",
    "author": "louata_la_boutique",
    "coauthors": [],
    "likes": 31,
    "comments": 0
  },
  {
    "id": "DIRUhNUKxMa",
    "date": "2025-04-10",
    "title": "Made in Congo — un couple en tenues Louata",
    "caption": "Made in Congo #madeincongo #brazza",
    "type": "photo",
    "category": "Marque",
    "tags": [
      "marque",
      "made in congo",
      "couple"
    ],
    "url": "https://www.instagram.com/p/DIRUhNUKxMa/",
    "cover": "/photos/louata/social/34-DIRUhNUKxMa.jpg",
    "author": "louata_la_boutique",
    "coauthors": [],
    "likes": 27,
    "comments": 0
  },
  {
    "id": "DH-swVSqWdE",
    "date": "2025-04-03",
    "title": "Made in Congo #brazza",
    "caption": "#osezlouata #modeafricaine #congobrazzaville #chemise",
    "type": "reel",
    "category": "Collection",
    "tags": [
      "collection",
      "homme",
      "made in congo"
    ],
    "url": "https://www.instagram.com/p/DH-swVSqWdE/",
    "cover": "/photos/louata/social/35-DH-swVSqWdE.jpg",
    "author": "louata_la_boutique",
    "coauthors": [],
    "likes": 21,
    "comments": 0
  },
  {
    "id": "DHgb1TSq6yH",
    "date": "2025-03-22",
    "title": "Les dames Louata en rose",
    "caption": "Les dames louata sont les plus belles\n\n@1_ange_du_bonheur",
    "type": "carrousel",
    "category": "Collection",
    "tags": [
      "collection",
      "femme",
      "ensemble"
    ],
    "url": "https://www.instagram.com/p/DHgb1TSq6yH/",
    "cover": "/photos/louata/social/36-DHgb1TSq6yH.jpg",
    "author": "louata_la_boutique",
    "coauthors": [
      "1_ange_du_bonheur"
    ],
    "likes": 45,
    "comments": 0,
    "featured": true
  },
  {
    "id": "DHbX4CIKN_Y",
    "date": "2025-03-20",
    "title": "Un cadre, un style, une attitude",
    "caption": "Un Cadre, un style une attitude 🖤🤍\n\n@louata_habille @242tacosstreet \n#brazzaville🇨🇬 #congobrazzaville",
    "type": "reel",
    "category": "Collaboration",
    "tags": [
      "collaboration",
      "robe",
      "style"
    ],
    "url": "https://www.instagram.com/p/DHbX4CIKN_Y/",
    "cover": "/photos/louata/social/37-DHbX4CIKN_Y.jpg",
    "author": "madame_doriane_officiel",
    "coauthors": [
      "242tacosstreet",
      "louata_la_boutique"
    ],
    "likes": 75,
    "comments": 0
  },
  {
    "id": "DHaqoOFqdZi",
    "date": "2025-03-20",
    "title": "Le processus Louata",
    "caption": "",
    "type": "reel",
    "category": "Atelier",
    "tags": [
      "atelier",
      "coulisses",
      "processus"
    ],
    "url": "https://www.instagram.com/p/DHaqoOFqdZi/",
    "cover": "/photos/louata/social/38-DHaqoOFqdZi.jpg",
    "author": "louata_la_boutique",
    "coauthors": [],
    "likes": 120,
    "comments": 0
  },
  {
    "id": "DHX57xXqdEO",
    "date": "2025-03-19",
    "title": "Emmanuella — une robe, un nom",
    "caption": "Nous lui avons trouvé un nom elle va s’appeler : Emmanuella\n\nJolie et unique \n\n#congo",
    "type": "photo",
    "category": "Collection",
    "tags": [
      "collection",
      "robe",
      "emmanuella"
    ],
    "url": "https://www.instagram.com/p/DHX57xXqdEO/",
    "cover": "/photos/louata/social/39-DHX57xXqdEO.jpg",
    "author": "louata_la_boutique",
    "coauthors": [
      "madame_doriane_officiel"
    ],
    "likes": 71,
    "comments": 4
  },
  {
    "id": "DG2xrwLNnW9",
    "date": "2025-03-06",
    "title": "La robe Emmanuelle",
    "caption": "La robe Emmanuelle \n\n#osezlouata #modeafricaine #styleinspiration",
    "type": "reel",
    "category": "Collection",
    "tags": [
      "collection",
      "robe",
      "emmanuelle"
    ],
    "url": "https://www.instagram.com/p/DG2xrwLNnW9/",
    "cover": "/photos/louata/social/40-DG2xrwLNnW9.jpg",
    "author": "louata_la_boutique",
    "coauthors": [
      "madame_doriane_officiel"
    ],
    "likes": 49,
    "comments": 0
  },
  {
    "id": "DGsGtNYKGaR",
    "date": "2025-03-02",
    "title": "Mars : la femme LOUATA",
    "caption": "Pour ce mois de mars , la femme ❤️ \n\nDifférents modèles disponibles en boutique et oui bien sur nous livrons. \n\nMerci de faire notre force . Louata wa toma \n\n#modeafricaine #atelierdelacreation #boutiquecollection",
    "type": "reel",
    "category": "Collection",
    "tags": [
      "collection",
      "femme",
      "mars"
    ],
    "url": "https://www.instagram.com/p/DGsGtNYKGaR/",
    "cover": "/photos/louata/social/41-DGsGtNYKGaR.jpg",
    "author": "louata_la_boutique",
    "coauthors": [
      "madame_doriane_officiel"
    ],
    "likes": 105,
    "comments": 2
  },
  {
    "id": "DGni36lqEUj",
    "date": "2025-02-28",
    "title": "Collection de mars — Exclusive",
    "caption": "Notre collection de mars pour femme. \nExclusive est son nom car la spécificité de celle ci est que vous ne retrouvez jamais le même imprimé avec la même coupe . \n\nNous vous assurons donc l’unicité de votre tenue \n\n#osezlouata #modeafricaine #styleinspiration #congobrazzaville",
    "type": "reel",
    "category": "Collection",
    "tags": [
      "collection",
      "femme",
      "exclusive"
    ],
    "url": "https://www.instagram.com/p/DGni36lqEUj/",
    "cover": "/photos/louata/social/42-DGni36lqEUj.jpg",
    "author": "louata_la_boutique",
    "coauthors": [
      "chamslakama",
      "aksoldat242",
      "madame_doriane_officiel"
    ],
    "likes": 140,
    "comments": 8
  },
  {
    "id": "DF2CoGytoJA",
    "date": "2025-02-09",
    "title": "Dans l’atelier avec la CEO",
    "caption": "L’atelier restera cette espace de créativité des tenues pour vous avec vos exigences et votre niveau de détails . \n\nLorsque la ceo passe elle crée pour elle même. \n\nCe modèle s’appelle :edi. \n\nOn aime ?",
    "type": "reel",
    "category": "Atelier",
    "tags": [
      "atelier",
      "coulisses",
      "fondatrice"
    ],
    "url": "https://www.instagram.com/p/DF2CoGytoJA/",
    "cover": "/photos/louata/social/43-DF2CoGytoJA.jpg",
    "author": "louata_la_boutique",
    "coauthors": [],
    "likes": 34,
    "comments": 0
  },
  {
    "id": "DDt8E_1tOmq",
    "date": "2024-12-18",
    "title": "Robe ASTRID — nouvelle collection",
    "caption": "Découvrez la robe ASTRID dans la NOUVELLE COLLECTION 🛍️ . Fait en tissu Crêpe, aéré et respirant est idéale pour les climats chaud ainsi que son drapé qui rajoute une touche d’élégance et de raffinement ✨. \n\nDisponible en boutique et en précommande dès maintenant \n\n#lookdujour #robeafricaine #madeinafrica #madeincongo",
    "type": "photo",
    "category": "Collection",
    "tags": [
      "collection",
      "robe",
      "astrid"
    ],
    "url": "https://www.instagram.com/p/DDt8E_1tOmq/",
    "cover": "/photos/louata/social/44-DDt8E_1tOmq.jpg",
    "author": "louata_la_boutique",
    "coauthors": [],
    "likes": 47,
    "comments": 2
  },
  {
    "id": "C9Rxb0gtUBX",
    "date": "2024-07-11",
    "title": "Quand porter du noir ?",
    "caption": "Le noir c'est pas que pour les veillées hein 😁 On vous explique.\n\nQuand Porter du Noir ? 🖤\n\nLe noir, cette couleur intemporelle et versatile, a toujours une place spéciale dans notre garde-robe (surtout avec la fraîcheur de la saison sèche 😏). Mais à quel moment est-il le plus approprié de la porter ?\n\n• Lors des événements formels du type mariages, galas ou dîners d'affaires. S'habille en noir est alors synonyme d'élégance et de sophistication.\n\n• Lors des moments de réflexion : Lors de cérémonies ou de moments où le respect et la sobriété sont de mise, le noir est la couleur idéale. (C'est le cas le plus fréquent)\n\n• Lors des occasions spéciales comme les soirées entre amis, les  rendez-vous amoureux, les sorties, etc. Le noir est chic.\n\n• Votre style quotidien : On est en 2024 mes cher(e)s, vous pouvez simplement incorporez des pièces noires dans vos tenues de tous les jours pour un look minimaliste et moderne 😎\n\nChez LOUATA, nous croyons que le noir transcende les saisons et les occasions, apportant une touche de classe et de mystère à chaque tenue. 🖤✨\n\nEt vous, quel est votre moment préféré pour porter du noir ?",
    "type": "photo",
    "category": "Conseil style",
    "tags": [
      "conseil",
      "style",
      "noir"
    ],
    "url": "https://www.instagram.com/p/C9Rxb0gtUBX/",
    "cover": "/photos/louata/social/45-C9Rxb0gtUBX.jpg",
    "author": "louata_la_boutique",
    "coauthors": [],
    "likes": 15,
    "comments": 0
  },
  {
    "id": "C8wHwq0oWRJ",
    "date": "2024-06-28",
    "title": "Le savoir-faire de nos couturiers",
    "caption": "Est-ce qu'on en parle, du savoir-faire exceptionnel de nos couturiers ? \n\nOn doit vous diii ; chaque vêtement LOUATA est une œuvre d'art, façonnée avec soin par nos talentueux couturiers. Leur savoir-faire exceptionnel se reflète dans chaque détail, chaque couture, chaque finition (et personne dira le contraire 😁).\n\nNos artisans maîtrisent les techniques ancestrales tout en intégrant des innovations modernes pour créer des pièces uniques. Ils travaillent avec précision et passion, et transforment des tissus de haute qualité en créations élégantes et sophistiquées.\n\n#louatahabille  #SavoirFaire #Artisanat #ModeÉlégante #CoutureDeQualité #mode #osezlouata",
    "type": "photo",
    "category": "Atelier",
    "tags": [
      "atelier",
      "savoir-faire",
      "couture"
    ],
    "url": "https://www.instagram.com/p/C8wHwq0oWRJ/",
    "cover": "/photos/louata/social/46-C8wHwq0oWRJ.jpg",
    "author": "louata_la_boutique",
    "coauthors": [],
    "likes": 16,
    "comments": 0
  },
  {
    "id": "C7JH_FNpYl3",
    "date": "2024-05-19",
    "title": "Ensemble Louata : moins de prise de tête",
    "caption": "Passez moins de temps à choisir votre tenue du dimanche. Tous les ensembles Louata vous garantissent style et confort, mais surtout moins de prise de tête.\n\n#osezlouata aujourd'hui.. Ensemble disponible !\n.\n.\n#mode #model #styleinspiration #mode #modeafricaine🌍 #louatahabille",
    "type": "carrousel",
    "category": "Collection",
    "tags": [
      "collection",
      "ensemble",
      "dimanche"
    ],
    "url": "https://www.instagram.com/p/C7JH_FNpYl3/",
    "cover": "/photos/louata/social/47-C7JH_FNpYl3.jpg",
    "author": "louata_la_boutique",
    "coauthors": [],
    "likes": 25,
    "comments": 0
  },
  {
    "id": "C3-jFkBKPw1",
    "date": "2024-03-01",
    "title": "Ensemble homme en coton",
    "caption": "Votre vêtement parle pour vous. \n\nEnsemble homme \nMatière : coton \nTaille: Xl \n\n@hossieemmanuel9",
    "type": "carrousel",
    "category": "Collection",
    "tags": [
      "collection",
      "homme",
      "coton"
    ],
    "url": "https://www.instagram.com/p/C3-jFkBKPw1/",
    "cover": "/photos/louata/social/48-C3-jFkBKPw1.jpg",
    "author": "louata_la_boutique",
    "coauthors": [],
    "likes": 21,
    "comments": 0
  },
  {
    "id": "Cp-Kxs4DzMh",
    "date": "2023-03-19",
    "title": "Idée tenue kimono — le 3 en 1",
    "caption": "Idée tenue \n\nKimono \n\nCette tenue est en vérité un 3 en 1 \n.Vous pouvez mettre le haut avec une petite robe ou un pantalon noir \n\n.vous pouvez mettre le pantalon avec un haut blanc ou noir \n\n.vous pouvez tout simplement mettre l’ensemble\n\n#louata",
    "type": "photo",
    "category": "Collection",
    "tags": [
      "collection",
      "kimono",
      "conseil"
    ],
    "url": "https://www.instagram.com/p/Cp-Kxs4DzMh/",
    "cover": "/photos/louata/social/49-Cp-Kxs4DzMh.jpg",
    "author": "louata_la_boutique",
    "coauthors": [],
    "likes": 39,
    "comments": 1
  },
  {
    "id": "CjvYs5Ajnwv",
    "date": "2022-10-15",
    "title": "Défilé LOUATA",
    "caption": "",
    "type": "photo",
    "category": "Événement",
    "tags": [
      "événement",
      "défilé",
      "runway"
    ],
    "url": "https://www.instagram.com/p/CjvYs5Ajnwv/",
    "cover": "/photos/louata/social/50-CjvYs5Ajnwv.jpg",
    "author": "louata_la_boutique",
    "coauthors": [],
    "likes": 72,
    "comments": 4,
    "featured": true
  }
];

export const SOCIAL_CATEGORIES: string[] = ["Tout", ...new Set(SOCIAL_POSTS.map(p => p.category))];

export const socialByEvent = (slug: string) => SOCIAL_POSTS.filter(p => p.event === slug);
export const FEATURED_POSTS = SOCIAL_POSTS.filter(p => p.featured);
