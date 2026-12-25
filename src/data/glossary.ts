import type { Locale } from "@/i18n/config";

interface Entry {
  readonly match: string;
  readonly note: string;
}

const EN: readonly Entry[] = [
  { match: "monsoons?", note: "Winds of the Indian Ocean that reverse with the seasons. Ships sailed out on one and home on the other." },
  { match: "steppes?", note: "Dry grassland without trees. The Eurasian steppe runs from Hungary to Mongolia." },
  { match: "Great Khan|khans?", note: "A ruler among Turkic and Mongol peoples. The Great Khan stood above the others." },
  { match: "caliphs?", note: "A successor of Muhammad as leader of the Muslim community." },
  { match: "caliphates?", note: "The realm led by a caliph." },
  { match: "sultans?", note: "A Muslim ruler who holds power, sometimes in the name of a caliph." },
  { match: "tribute", note: "Goods or money paid to a stronger power as a sign of submission." },
  { match: "junks?", note: "A Chinese sailing ship with battened sails and a hull divided into compartments." },
  { match: "shoguns?", note: "The military ruler of Japan, who governed while the emperor reigned." },
  { match: "samurai", note: "A Japanese warrior in the service of a lord." },
  { match: "viziers?", note: "The chief minister of a ruler." },
  { match: "vassals?", note: "Someone who holds land or power from a lord and owes loyalty in return." },
  { match: "mansas?", note: "The title of the rulers of Mali." },
  { match: "eunuchs?", note: "A castrated man in palace service. Some became powerful officials." },
  { match: "papyrus", note: "A writing sheet made from the stem of a Nile reed." },
  { match: "Sahel", note: "The dry belt between the Sahara and the wetter lands to its south." },
  { match: "blockade", note: "Cutting off a place by stopping ships and supplies." },
  { match: "armistice", note: "An agreement to stop fighting. The war ends only with a treaty." },
  { match: "galleons?", note: "A large ocean-going ship of the sixteenth and seventeenth centuries." },
  { match: "ziggurats?", note: "A stepped temple platform of Mesopotamia." },
  { match: "sutras?", note: "A sacred text of Buddhism." },
  { match: "steles?|stelae?", note: "An upright stone slab carved with text or pictures." },
  { match: "stupas?", note: "A Buddhist mound that holds relics." },
  { match: "mita", note: "Work owed in turn to the state in the Andes. Spain later forced it on miners." },
  { match: "consuls?", note: "One of the two magistrates who led the Roman Republic for a year. France used the title again from 1799." },
  { match: "triremes?", note: "A Greek warship with three rows of oars on each side." },
  { match: "serfs?|serfdom", note: "A peasant bound to a lord's land." },
  { match: "satraps?|satrap(?:y|ies)", note: "A governor of a Persian province, or the province itself." },
  { match: "quipus?", note: "Knotted cords used by the Inca to record numbers." },
  { match: "polis", note: "A Greek city that governed itself and the land around it." },
  { match: "outriggers?", note: "A float fixed beside a canoe that keeps it steady at sea." },
  { match: "movable type", note: "Single characters set together to print a page, then used again." },
  { match: "indulgences?", note: "A pardon granted by the Catholic Church for the penalty due for sins. Some were sold." },
  { match: "janissar(?:y|ies)", note: "A soldier of the sultan's standing infantry, at first taken as a boy from Christian families." },
  { match: "hoplites?", note: "A Greek foot soldier with a large round shield." },
  { match: "griots?", note: "A West African keeper of history, poetry and music." },
  { match: "cuneiform", note: "Writing pressed into clay with a wedge-shaped reed." },
  { match: "chinampas?", note: "A farming plot built up in the shallow lakes of the Valley of Mexico." },
  { match: "astrolabes?", note: "An instrument that measures the height of stars to find time and latitude." },
];

const FR: readonly Entry[] = [
  { match: "moussons?", note: "Vents de l’océan Indien qui s’inversent selon la saison. On partait avec l’un, on rentrait avec l’autre." },
  { match: "steppes?", note: "Prairie sèche et sans arbres. La steppe eurasienne va de la Hongrie à la Mongolie." },
  { match: "Grand Khan|khans?", note: "Souverain chez les peuples turcs et mongols. Le Grand Khan est au-dessus des autres." },
  { match: "califes?", note: "Successeur de Mahomet à la tête de la communauté musulmane." },
  { match: "califats?", note: "Territoire dirigé par un calife." },
  { match: "sultans?", note: "Souverain musulman qui détient le pouvoir, parfois au nom d’un calife." },
  { match: "tributs?", note: "Biens ou argent versés à un plus puissant en signe de soumission." },
  { match: "jonques?", note: "Voilier chinois aux voiles lattées et à la coque divisée en compartiments." },
  { match: "shoguns?", note: "Chef militaire du Japon, qui gouverne pendant que l’empereur règne." },
  { match: "samouraïs?", note: "Guerrier japonais au service d’un seigneur." },
  { match: "vizirs?", note: "Principal ministre d’un souverain." },
  { match: "vassa(?:l|ux|le|les)", note: "Personne qui tient une terre ou un pouvoir d’un seigneur et lui doit fidélité." },
  { match: "mansas?", note: "Titre des souverains du Mali." },
  { match: "eunuques?", note: "Homme castré au service du palais. Certains devinrent de puissants dignitaires." },
  { match: "papyrus", note: "Feuille à écrire tirée de la tige d’un roseau du Nil." },
  { match: "Sahel", note: "Bande sèche entre le Sahara et les terres plus humides du sud." },
  { match: "blocus", note: "Isoler un lieu en arrêtant les navires et le ravitaillement." },
  { match: "armistice", note: "Accord pour cesser les combats. Seul un traité met fin à la guerre." },
  { match: "galions?", note: "Grand navire de haute mer des XVIe et XVIIe siècles." },
  { match: "ziggourats?", note: "Temple mésopotamien construit en terrasses." },
  { match: "soutras?|sûtras?", note: "Texte sacré du bouddhisme." },
  { match: "stèles?", note: "Pierre dressée, gravée de textes ou d’images." },
  { match: "stupas?", note: "Monticule bouddhique qui abrite des reliques." },
  { match: "mita", note: "Travail dû à tour de rôle à l’État dans les Andes. L’Espagne l’imposa ensuite aux mineurs." },
  { match: "consuls?", note: "L’un des deux magistrats à la tête de la République romaine pour un an. La France reprend ce titre en 1799." },
  { match: "trières?|trirèmes?", note: "Navire de guerre grec à trois rangs de rames par côté." },
  { match: "serfs?|servage", note: "Paysan attaché à la terre d’un seigneur." },
  { match: "satrap(?:e|es|ie|ies)", note: "Gouverneur d’une province perse, ou la province elle-même." },
  { match: "quipus?", note: "Cordelettes à nœuds avec lesquelles les Incas notaient les nombres." },
  { match: "caractères mobiles", note: "Signes séparés que l’on assemble pour imprimer une page, puis que l’on réutilise." },
  { match: "indulgences?", note: "Remise, accordée par l’Église catholique, de la peine due pour les péchés. Certaines étaient vendues." },
  { match: "janissaires?", note: "Soldat de l’infanterie permanente du sultan, d’abord enlevé enfant à des familles chrétiennes." },
  { match: "hoplites?", note: "Fantassin grec au grand bouclier rond." },
  { match: "griots?", note: "Gardien ouest-africain de l’histoire, de la poésie et de la musique." },
  { match: "cunéiformes?", note: "Écriture imprimée dans l’argile avec un roseau taillé en coin." },
  { match: "chinampas?", note: "Parcelle cultivée gagnée sur les lacs peu profonds de la vallée de Mexico." },
  { match: "astrolabes?", note: "Instrument qui mesure la hauteur des astres pour trouver l’heure et la latitude." },
];

const compile = (entries: readonly Entry[]) => entries.map(({ match, note }) => ({ note, pattern: new RegExp(`(?<![\\p{L}\\p{N}-])(?:${match})(?![\\p{L}\\p{N}-])`, "u") }));
const PATTERNS = { en: compile(EN), fr: compile(FR) } as const;

export interface GlossaryHit {
  readonly text: string;
  readonly note: string;
}

export function glossaryHits(text: string, locale: Locale): readonly GlossaryHit[] {
  return PATTERNS[locale].flatMap(({ note, pattern }) => {
    const found = pattern.exec(text)?.[0];
    return found ? [{ text: found, note }] : [];
  });
}
