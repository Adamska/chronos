import type { Locale } from "@/i18n/config";
import type { LonLat } from "@/types/chronicle";
import type { Era } from "@/types/story";

export interface StoryMeta {
  readonly era: Era;
  readonly at: LonLat;
  readonly question: Readonly<Record<Locale, string>>;
}

const meta = (era: Era, at: LonLat, en: string, fr: string): StoryMeta => ({ era, at, question: { en, fr } });

export const FEATURED_STORIES = ["greece-alexander", "mongol-empire", "revolution-napoleon"] as const;

export const STORY_META: Readonly<Record<string, StoryMeta>> = {
  mesopotamia: meta("antiquity", [44.4, 32.5], "How did mud, reeds and two rivers give birth to the first cities?", "Comment la boue, les roseaux et deux fleuves ont-ils fait naître les premières villes ?"),
  "ancient-egypt": meta("antiquity", [31.2, 27], "What kept one kingdom standing for three thousand years?", "Qu’est-ce qui a permis à un même royaume de durer trois mille ans ?"),
  "greece-alexander": meta("antiquity", [24, 38], "How did rival cities around a small sea open the road to the Indus?", "Comment des cités rivales autour d’une petite mer ont-elles ouvert la route de l’Indus ?"),
  "roman-empire": meta("antiquity", [12.5, 41.9], "How does a village on a ford come to rule an entire sea?", "Comment un village près d’un gué finit-il par dominer toute une mer ?"),
  "persian-empire": meta("antiquity", [52, 32], "How do you govern forty peoples who do not share a language?", "Comment gouverner quarante peuples qui ne parlent pas la même langue ?"),
  "imperial-china": meta("antiquity", [110, 34.5], "Why did a unified China keep coming back together?", "Pourquoi la Chine unifiée s’est-elle toujours reconstituée ?"),
  "fall-of-rome": meta("antiquity", [15, 44], "Did Rome fall, or did it slowly become something else?", "Rome est-elle tombée, ou est-elle lentement devenue autre chose ?"),
  "journey-xuanzang": meta("middle-ages", [80, 36], "Why would a monk walk to India and back for books?", "Pourquoi un moine marche-t-il jusqu’en Inde pour rapporter des livres ?"),
  "silk-road": meta("antiquity", [68, 39.5], "What really travelled along the Silk Road?", "Qu’est-ce qui voyageait vraiment sur la route de la soie ?"),
  "bantu-expansion": meta("middle-ages", [22, -5], "How did one family of languages come to span half a continent?", "Comment une famille de langues a-t-elle gagné la moitié d’un continent ?"),
  "polynesian-voyaging": meta("middle-ages", [-160, -10], "How do you find an island in the largest ocean without a compass?", "Comment trouver une île dans le plus grand océan du monde, sans boussole ?"),
  "islamic-golden-age": meta("middle-ages", [44.4, 33.3], "Why did the world’s knowledge flow to Baghdad?", "Pourquoi le savoir du monde a-t-il convergé vers Bagdad ?"),
  vikings: meta("middle-ages", [8, 61], "What drove farmers from the fjords to four continents?", "Qu’est-ce qui a poussé des paysans des fjords jusque sur quatre continents ?"),
  crusades: meta("middle-ages", [35, 32.5], "What happens when three faiths claim the same city?", "Que se passe-t-il quand trois religions revendiquent la même ville ?"),
  "indian-ocean-world": meta("middle-ages", [70, 10], "How did a wind that turns twice a year link three continents?", "Comment un vent qui tourne deux fois par an a-t-il relié trois continents ?"),
  "west-african-empires": meta("middle-ages", [-3, 15], "Who controlled the gold that crossed the Sahara?", "Qui contrôlait l’or qui traversait le Sahara ?"),
  "mongol-empire": meta("middle-ages", [103, 47], "How did a people of herders conquer the largest land empire in history?", "Comment un peuple d’éleveurs a-t-il conquis le plus vaste empire terrestre de l’histoire ?"),
  "thread-numerals": meta("middle-ages", [60, 30], "How did the number zero reach your keyboard?", "Comment le zéro est-il arrivé jusqu’à votre clavier ?"),
  "thread-paper": meta("middle-ages", [70, 37], "How did a workshop secret from China end up in every home?", "Comment un secret d’atelier chinois est-il entré dans toutes les maisons ?"),
  "thread-plague": meta("middle-ages", [30, 45], "What happens to a society that loses a third of its people?", "Que devient une société qui perd un tiers de ses habitants ?"),
  "journey-ibn-battuta": meta("middle-ages", [40, 25], "How far could one traveller go in the fourteenth century?", "Jusqu’où pouvait aller un voyageur du XIVe siècle ?"),
  "journey-zheng-he": meta("middle-ages", [90, 10], "Why did the greatest fleet in the world stop sailing?", "Pourquoi la plus grande flotte du monde a-t-elle cessé de naviguer ?"),
  "ottoman-empire": meta("early-modern", [29, 41], "How does a frontier principality last six hundred years?", "Comment une principauté de frontière a-t-elle duré six cents ans ?"),
  "france-england": meta("early-modern", [0, 49.5], "Why did two neighbours fight for seven centuries?", "Pourquoi deux voisins se sont-ils combattus pendant sept siècles ?"),
  "aztecs-incas": meta("early-modern", [-85, 5], "How were two great empires built without iron, wheels or horses?", "Comment bâtir deux grands empires sans fer, sans roue et sans chevaux ?"),
  "age-of-sail": meta("early-modern", [-25, 20], "What did it cost to join the oceans together?", "Qu’a coûté la réunion des océans ?"),
  "columbian-exchange": meta("early-modern", [-50, 20], "How did two crossings change what everyone eats?", "Comment quelques traversées ont-elles changé ce que tout le monde mange ?"),
  "thread-silver": meta("early-modern", [-65.7, -19.6], "How did one mountain in the Andes connect the whole world?", "Comment une seule montagne des Andes a-t-elle relié le monde entier ?"),
  "thread-printing": meta("early-modern", [8.3, 50], "What happens when words become cheap?", "Que se passe-t-il quand les mots deviennent bon marché ?"),
  "journey-equiano": meta("early-modern", [-35, 25], "How did one man’s story help turn a nation against the slave trade?", "Comment le récit d’un homme a-t-il aidé à dresser un pays contre la traite ?"),
  "revolution-napoleon": meta("modern", [6, 48], "How did a revolution for liberty end with an emperor?", "Comment une révolution pour la liberté s’est-elle achevée avec un empereur ?"),
  "industrial-revolution": meta("modern", [-2, 53], "Why did the machines start here, and who paid for them?", "Pourquoi les machines sont-elles nées ici, et qui en a payé le prix ?"),
  "world-war-one": meta("modern", [10, 48.5], "How did one shot in Sarajevo draw in the whole world?", "Comment un coup de feu à Sarajevo a-t-il entraîné le monde entier ?"),
  "world-war-two": meta("modern", [20, 50], "How did the world break twice in thirty years, and what stopped it?", "Comment le monde s’est-il brisé deux fois en trente ans, et qu’est-ce qui l’a arrêté ?"),
  decolonization: meta("modern", [35, 12], "How did empires that seemed permanent vanish in thirty years?", "Comment des empires qui semblaient éternels ont-ils disparu en trente ans ?"),
  "space-race": meta("modern", [-20, 40], "How did two rivals reach the Moon in twelve years?", "Comment deux rivaux ont-ils mis la Lune à portée en douze ans ?"),
  "india-empires": meta("middle-ages", [79, 22.5], "Why was it so hard to hold the whole of India, and why did so many try?", "Pourquoi était-il si difficile de tenir toute l’Inde, et pourquoi tant de souverains ont-ils essayé ?"),
  "southeast-asia": meta("middle-ages", [105, 8], "How did winds, rice and narrow straits raise kingdoms between India and China?", "Comment les vents, le riz et les détroits ont-ils fait naître des royaumes entre l’Inde et la Chine ?"),
  byzantium: meta("middle-ages", [28.98, 41.01], "How did one walled city keep the Roman Empire alive for eleven centuries?", "Comment une ville derrière ses murs a-t-elle fait vivre l’Empire romain onze siècles de plus ?"),
  "americas-before-1492": meta("antiquity", [-88, 12], "What did two continents invent when no one else was watching?", "Qu’ont inventé deux continents à l’abri du regard des autres ?"),
  japan: meta("early-modern", [137, 36], "How did islands that borrowed so much, then shut their ports, become an empire?", "Comment des îles qui avaient tant emprunté, puis fermé leurs ports, sont-elles devenues un empire ?"),
  "renaissance-reformations": meta("early-modern", [9, 48], "What happens when Europe can no longer agree on who speaks for God?", "Que se passe-t-il quand l’Europe ne s’accorde plus sur qui parle au nom de Dieu ?"),
  "slave-trades": meta("early-modern", [-20, 8], "How did millions of captives resist a trade that spanned two oceans and a desert?", "Comment des millions de captifs ont-ils résisté à une traite qui traversait deux océans et un désert ?"),
  "cold-war": meta("modern", [15, 50], "How cold was the Cold War for the countries where it was fought?", "La guerre froide fut-elle vraiment froide pour les pays où elle s’est livrée ?"),
  "phoenicians-carthage": meta("antiquity", [18,36.5], "How did a few ports below Mount Lebanon come to challenge Rome itself?", "Comment quelques ports au pied du mont Liban en sont-ils venus à défier Rome elle-même ?"),
  buddhism: meta("antiquity", [90,27], "How did the words of one wandering teacher reach Java, Tibet and Japan, and almost fall silent where he spoke them?", "Comment les paroles d’un maître errant ont-elles atteint Java, le Tibet et le Japon, et presque disparu là où il les prononça ?"),
  ethiopia: meta("antiquity", [38.7,14.1], "How did a kingdom in the mountains stay its own master for almost two thousand years?", "Comment un royaume des montagnes est-il resté son propre maître pendant près de deux mille ans ?"),
  korea: meta("middle-ages", [127.8,36.5], "How did a peninsula surrounded by giants keep its own name, its own language and its own letters?", "Comment une péninsule entourée de géants a-t-elle gardé son nom, sa langue et ses propres lettres ?"),
  russia: meta("early-modern", [60,57], "How did a small town on a forest river come to rule eleven time zones?", "Comment une petite ville au bord d’une rivière des forêts en est-elle venue à gouverner onze fuseaux horaires ?"),
  "qing-china": meta("early-modern", [112,36], "How did a small people from the northeast come to govern a third of humanity, and why did it end with a child?", "Comment un petit peuple du Nord-Est en est-il venu à gouverner un tiers de l’humanité, et pourquoi tout s’achève-t-il avec un enfant ?"),
  "american-independences": meta("modern", [-75,8], "When the Americas became independent, who actually became free?", "Quand les Amériques sont devenues indépendantes, qui est vraiment devenu libre ?"),
  "american-west": meta("modern", [-100,40], "What did the winning of the West look like to those who were already there?", "À quoi ressemblait la conquête de l’Ouest pour ceux qui y vivaient déjà ?"),
  "scramble-africa": meta("modern", [20,2], "What did the conquest of Africa look like from the African side?", "À quoi ressemblait la conquête de l’Afrique, vue du côté africain ?"),
};

export function eraOfStory(id: string, startYear: number, endYear: number): Era {
  const known = STORY_META[id]?.era;
  if (known) return known;
  const middle = (startYear + endYear) / 2;
  return middle < 500 ? "antiquity" : middle < 1450 ? "middle-ages" : middle < 1789 ? "early-modern" : "modern";
}
