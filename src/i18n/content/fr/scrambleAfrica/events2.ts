import type { EventTranslation } from "@/i18n/contentTypes";

export const events2: Readonly<Record<string, EventTranslation>> = {
  "scramble-omdurman": {
    title: "Un matin à Omdourman",
    place: "Plaine de Karari, près d’Omdourman",
    summary: "Le 2 septembre 1898, quelque 50\u00a0000 soldats de l’État mahdiste chargent une armée anglo-égyptienne dans la plaine de Karari. En cinq heures environ, l’artillerie, les fusils et les mitrailleuses Maxim en tuent autour de 12\u00a0000. Kitchener a moins de cinquante morts.",
    context: "Les Soudanais avaient chassé la domination égyptienne en 1885 derrière Muhammad Ahmad, le Mahdi, et bâti un État à Omdourman sous son successeur, le khalife Abdallahi. Londres dit venger le général Gordon. Il s’agit aussi de tenir les Français à l’écart du Nil. Beaucoup de blessés sont laissés à l’agonie ou abattus sur place.",
    whyHere: "Omdourman fait face à Khartoum, là où se rejoignent le Nil Bleu et le Nil Blanc. Des canonnières remontent le fleuve, et un chemin de fer posé à travers le désert de Nubie apporte obus et vivres à une armée de 25\u00a0000 hommes environ.",
  },
  "scramble-fashoda": {
    title: "Deux drapeaux à Fachoda",
    place: "Fachoda, royaume shilluk",
    summary: "Le 10 juillet 1898, le capitaine Marchand atteint Fachoda, sur le Nil Blanc, avec quelque 120 tirailleurs ouest-africains, après deux ans de marche et de navigation. En septembre, Kitchener arrive avec cinq canonnières. Londres et Paris frôlent la guerre avant que la France ne cède, en novembre.",
    context: "La France rêve d’une bande de colonies de l’Atlantique à la mer Rouge, la Grande-Bretagne d’une ligne du Caire au Cap. Le roi shilluk Kur Abd al-Fadil doit composer avec les deux, chez lui. En 1904, les deux empires règlent leurs querelles\u00a0: l’Égypte pour l’un, le Maroc pour l’autre.",
    whyHere: "Fachoda est au croisement des deux rêves, sur une berge sèche au bord d’un immense marais, le Sudd. Qui tient le haut Nil, pense-t-on alors, tient l’eau de l’Égypte.",
  },
  "scramble-railway": {
    title: "Le rail atteint le lac Victoria",
    place: "Kisumu, lac Victoria",
    summary: "En décembre 1901, un chemin de fer venu de Mombasa atteint la rive du lac Victoria, à plus de 900 kilomètres dans les terres. Quelque 32\u00a0000 ouvriers ont été amenés des Indes britanniques\u00a0; environ 2\u00a0500 d’entre eux y sont morts.",
    context: "La ligne doit permettre de tenir l’Ouganda et les sources du Nil. Les Nandis, dont elle traverse les collines, la combattent pendant dix ans, jusqu’à ce qu’un officier britannique abatte leur chef Koitalel arap Samoei lors d’une rencontre de paix, en 1905. Pour rentabiliser le chemin de fer, le gouvernement donne à des colons blancs des terres maasaïs et kikuyus.",
    whyHere: "Depuis le port, les rails montent à travers la brousse sèche, franchissent des hauteurs de 2\u00a0700 mètres et descendent la paroi du Rift. Le lac ouvre ensuite des routes d’eau vers l’Ouganda et l’Afrique orientale allemande.",
    schematic: {
      westLabel: "Lac Victoria",
      eastLabel: "Mombasa et l’Inde",
      eastbound: ["ivoire", "peaux", "coton", "café"],
      westbound: ["soldats", "colons", "rails", "tissus"],
    },
  },
  "scramble-rubber-atrocities": {
    title: "Le caoutchouc et les mains coupées",
    place: "Lac Mai-Ndombe, État indépendant du Congo",
    summary: "En 1903, le consul britannique Roger Casement remonte le Congo et note ce que les gens lui racontent. Les villages doivent livrer du caoutchouc sauvage\u00a0; si les paniers ne sont pas pleins, des soldats prennent des otages, brûlent les maisons, tuent et coupent des mains.",
    context: "Léopold s’est déclaré maître de toute terre sans occupant visible. Les pneus des vélos et des autos font flamber le prix du caoutchouc dès les années 1890. La guerre, la faim, les maladies et la fuite coûtent des millions d’habitants\u00a0; faute de recensement, les estimations varient beaucoup, et certaines atteignent dix millions. Des photographies de missionnaires et une campagne à l’étranger obligent le roi à céder le Congo à la Belgique en 1908.",
    whyHere: "Le caoutchouc vient de lianes qui poussent haut dans la forêt et qu’il faut chercher chaque mois plus loin. Les rivières permettent aux vapeurs et aux hommes armés d’atteindre les villages, et aux réfugiés que Casement rencontre de fuir en pirogue.",
  },
  "scramble-herero-genocide": {
    title: "Le génocide des Hereros et des Namas",
    place: "Waterberg, Sud-Ouest africain allemand",
    summary: "En août 1904, les troupes allemandes encerclent les Hereros au Waterberg, puis repoussent les survivants dans l’Omaheke, sans eau, et gardent les puits. Le 2 octobre, le général von Trotha ordonne d’abattre tout Herero trouvé dans la colonie. Les Namas, qui se soulèvent à l’automne, connaissent le même sort.",
    context: "Des colons avaient pris terres et bétail, et en janvier les Hereros s’étaient soulevés avec Samuel Maharero. Les prisonniers sont ensuite soumis au travail forcé dans des camps comme celui de Shark Island, où une grande partie d’entre eux meurent. Au total, peut-être 40\u00a0000 à 80\u00a0000 Hereros et environ 10\u00a0000 Namas périssent\u00a0: la plus grande partie du premier peuple, la moitié du second. L’Allemagne a reconnu le génocide en 2021.",
    whyHere: "Le Waterberg est un long plateau pourvu de sources, où les familles se sont rassemblées avec leurs troupeaux. À l’est s’étend l’Omaheke, plaine de sable sans eau de surface, puis le Bechuanaland britannique, que quelques milliers de personnes seulement atteignent.",
  },
  "scramble-maji-maji": {
    title: "La guerre des Maji-Maji",
    place: "Collines du Matumbi, Afrique orientale allemande",
    summary: "En juillet 1905, des paysans des collines du Matumbi arrachent le coton qu’on les force à cultiver. En quelques semaines, une vingtaine de peuples du sud entrent en guerre contre les Allemands, unis par une eau sacrée, maji, qui changerait les balles en gouttes.",
    context: "Kinjikitile Ngwale, un guérisseur de Ngarambe, distribuait l’eau et le message\u00a0; il est pendu en août. Les mitrailleuses brisent les assauts contre les forts. L’armée brûle ensuite champs et greniers pendant deux ans. Entre 75\u00a0000 et 300\u00a0000 personnes meurent, la plupart de faim.",
    whyHere: "Les collines s’étendent entre la côte et le fleuve Rufiji, où les pèlerins peuvent aller et venir sans être vus. Le message suit les vallées et les sentiers, plus vite que les forts allemands ne le comprennent.",
  },
  "scramble-land-act": {
    title: "L’Afrique du Sud réserve la terre",
    place: "Kimberley, Union sud-africaine",
    summary: "En juin 1913, le parlement de la jeune Union sud-africaine interdit aux Noirs, les deux tiers de la population, d’acheter ou de louer des terres hors de réserves qui couvrent environ sept pour cent du pays.",
    context: "L’Empire britannique a écrasé les républiques boers en 1902, puis remis le pouvoir à une minorité blanche en 1910. Des milliers de familles de métayers sont chassées des fermes en plein hiver. Le journaliste Sol Plaatje part à leur rencontre à bicyclette, puis s’embarque pour Londres avec une délégation du futur ANC, en vain.",
    whyHere: "Plaatje vit à Kimberley, ville née du diamant, au bord des fermes de l’État libre d’Orange. Les mines et les fermes blanches veulent une main-d’œuvre à bas prix, que des familles sans terre devront fournir.",
  },
  "scramble-nigeria": {
    title: "Le Nigeria tracé d’un trait",
    place: "Lagos",
    summary: "Le 1er janvier 1914, Frederick Lugard proclame à Lagos que deux protectorats britanniques n’en font plus qu’un, le Nigeria. Il réunit les émirats de l’ancien califat de Sokoto, les royaumes yorubas, des communautés igbos et des locuteurs de centaines de langues.",
    context: "Sokoto est tombée en 1903, et Bénin a été brûlée et pillée en 1897. La fusion a un but simple\u00a0: les droits de douane des ports du sud paieront pour le nord. Cette année-là, seuls l’Éthiopie et le Liberia échappent à la domination européenne. À l’indépendance, la plupart des frontières coloniales seront conservées, par crainte de nouvelles guerres.",
    whyHere: "Lagos, port insulaire, est le débouché de l’huile de palme et la tête d’un chemin de fer vers Kano. Les nouvelles frontières suivent des accords avec la France et l’Allemagne et coupent des peuples comme les Haoussas, les Baribas et les Yorubas.",
  },
};
