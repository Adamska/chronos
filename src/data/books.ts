import type { Locale } from "@/i18n/config";

export interface Book {
  readonly author: string;
  readonly title: string;
}

type Entry = readonly [author: string, title: string];

const shelf = (en: readonly Entry[], fr: readonly Entry[]): Readonly<Record<Locale, readonly Book[]>> => {
  const open = (entries: readonly Entry[]): readonly Book[] => entries.map(([author, title]) => ({ author, title }));
  return { en: open(en), fr: open(fr) };
};

export const BOOKS: Readonly<Record<string, Readonly<Record<Locale, readonly Book[]>>>> = {
  mesopotamia: shelf([["Amanda H. Podany", "Weavers, Scribes, and Kings"], ["Paul Kriwaczek", "Babylon"]], [["Jean Bottéro", "Mésopotamie. L’écriture, la raison et les dieux"], ["Véronique Grandpierre", "Histoire de la Mésopotamie"]]),
  "ancient-egypt": shelf([["Toby Wilkinson", "The Rise and Fall of Ancient Egypt"], ["Ian Shaw (ed.)", "The Oxford History of Ancient Egypt"]], [["Nicolas Grimal", "Histoire de l’Égypte ancienne"], ["Pascal Vernus et Jean Yoyotte", "Dictionnaire des pharaons"]]),
  "greece-alexander": shelf([["Robin Lane Fox", "Alexander the Great"], ["Pierre Briant", "Alexander the Great and His Empire"]], [["Pierre Briant", "Alexandre le Grand"], ["Maurice Sartre", "Histoires grecques"]]),
  "roman-empire": shelf([["Mary Beard", "SPQR"], ["Greg Woolf", "Rome: An Empire’s Story"]], [["Mary Beard", "SPQR. Histoire de l’ancienne Rome"], ["Paul Veyne", "L’Empire gréco-romain"]]),
  "persian-empire": shelf([["Pierre Briant", "From Cyrus to Alexander"], ["Lloyd Llewellyn-Jones", "Persians: The Age of the Great Kings"]], [["Pierre Briant", "Histoire de l’Empire perse. De Cyrus à Alexandre"], ["Pierre Briant", "Darius. Les Perses et l’empire"]]),
  "imperial-china": shelf([["Mark Edward Lewis", "The Early Chinese Empires"], ["Valerie Hansen", "The Open Empire"]], [["Jacques Gernet", "Le Monde chinois"], ["Ivan P. Kamenarović", "La Chine classique"]]),
  "fall-of-rome": shelf([["Peter Brown", "The World of Late Antiquity"], ["Kyle Harper", "The Fate of Rome"]], [["Peter Brown", "Le Monde de l’Antiquité tardive"], ["Kyle Harper", "Comment l’Empire romain s’est effondré"]]),
  "silk-road": shelf([["Valerie Hansen", "The Silk Road: A New History"], ["Peter Frankopan", "The Silk Roads"]], [["Étienne de la Vaissière", "Histoire des marchands sogdiens"], ["Peter Frankopan", "Les Routes de la soie"]]),
  "americas-before-1492": shelf([["Charles C. Mann", "1491"], ["Michael D. Coe and Stephen Houston", "The Maya"]], [["Charles C. Mann", "1491. Nouvelles révélations sur les Amériques avant Christophe Colomb"], ["Claude-François Baudez", "Une histoire de la religion des Mayas"]]),
  "journey-xuanzang": shelf([["Sally Hovey Wriggins", "The Silk Road Journey with Xuanzang"], ["Tansen Sen", "Buddhism, Diplomacy, and Trade"]], [["René Grousset", "Sur les traces du Bouddha"], ["Wu Cheng’en", "La Pérégrination vers l’Ouest"]]),
  "bantu-expansion": shelf([["Jan Vansina", "Paths in the Rainforests"], ["François-Xavier Fauvelle", "The Golden Rhinoceros"]], [["François-Xavier Fauvelle (dir.)", "L’Afrique ancienne. De l’Acacus au Zimbabwe"], ["François-Xavier Fauvelle", "Le Rhinocéros d’or"]]),
  "polynesian-voyaging": shelf([["Christina Thompson", "Sea People"], ["Ben Finney", "Voyage of Rediscovery"]], [["Emmanuel Desclèves", "Le Peuple de l’océan"], ["Serge Tcherkézoff", "Tahiti, 1768"]]),
  "islamic-golden-age": shelf([["Jim Al-Khalili", "The House of Wisdom"], ["Dimitri Gutas", "Greek Thought, Arabic Culture"]], [["Ahmed Djebbar", "Une histoire de la science arabe"], ["Dimitri Gutas", "Pensée grecque, culture arabe"]]),
  vikings: shelf([["Neil Price", "Children of Ash and Elm"], ["Judith Jesch", "The Viking Diaspora"]], [["Pierre Bauduin", "Histoire des Vikings"], ["Régis Boyer", "Les Vikings"]]),
  crusades: shelf([["Christopher Tyerman", "God’s War"], ["Paul M. Cobb", "The Race for Paradise"]], [["Amin Maalouf", "Les Croisades vues par les Arabes"], ["Anne-Marie Eddé", "Saladin"]]),
  "indian-ocean-world": shelf([["K. N. Chaudhuri", "Trade and Civilisation in the Indian Ocean"], ["Abdul Sheriff", "Dhow Cultures of the Indian Ocean"]], [["Philippe Beaujard", "Les Mondes de l’océan Indien"], ["Sanjay Subrahmanyam", "Vasco de Gama"]]),
  "west-african-empires": shelf([["Michael A. Gomez", "African Dominion"], ["François-Xavier Fauvelle", "The Golden Rhinoceros"]], [["François-Xavier Fauvelle", "Le Rhinocéros d’or"], ["François-Xavier Fauvelle", "Les Masques et la Mosquée"]]),
  "mongol-empire": shelf([["Marie Favereau", "The Horde"], ["Timothy May", "The Mongol Empire"]], [["Marie Favereau", "La Horde"], ["Jean-Paul Roux", "Histoire de l’Empire mongol"]]),
  "thread-numerals": shelf([["Georges Ifrah", "The Universal History of Numbers"], ["Robert Kaplan", "The Nothing That Is"]], [["Georges Ifrah", "Histoire universelle des chiffres"], ["Denis Guedj", "Zéro"]]),
  "thread-paper": shelf([["Jonathan M. Bloom", "Paper Before Print"], ["Mark Kurlansky", "Paper: Paging Through History"]], [["Lucien Polastron", "Le Papier. 2000 ans d’histoire et de savoir-faire"], ["Pierre-Marc de Biasi", "Le Papier. Une aventure au quotidien"]]),
  "thread-plague": shelf([["Monica H. Green (ed.)", "Pandemic Disease in the Medieval World"], ["Ole J. Benedictow", "The Black Death"]], [["Patrick Boucheron", "Peste noire"], ["Jean-Noël Biraben", "Les Hommes et la peste"]]),
  "journey-ibn-battuta": shelf([["Ross E. Dunn", "The Adventures of Ibn Battuta"], ["Tim Mackintosh-Smith", "Travels with a Tangerine"]], [["Ibn Battûta", "Voyages (trad. Defrémery et Sanguinetti)"], ["Gabriel Martinez-Gros", "L’Empire islamique"]]),
  "journey-zheng-he": shelf([["Edward L. Dreyer", "Zheng He"], ["Louise Levathes", "When China Ruled the Seas"]], [["Dominique Lelièvre", "Le Dragon de lumière"], ["Timothy Brook", "Sous l’œil des dragons"]]),
  "india-empires": shelf([["Romila Thapar", "The Penguin History of Early India"], ["Richard M. Eaton", "India in the Persianate Age"]], [["Claude Markovits (dir.)", "Histoire de l’Inde moderne"], ["Alain Daniélou", "Histoire de l’Inde"]]),
  "southeast-asia": shelf([["Victor Lieberman", "Strange Parallels"], ["Anthony Reid", "A History of Southeast Asia"]], [["George Cœdès", "Les États hindouisés d’Indochine et d’Indonésie"], ["Denys Lombard", "Le Carrefour javanais"]]),
  byzantium: shelf([["Judith Herrin", "Byzantium"], ["Anthony Kaldellis", "The New Roman Empire"]], [["Michel Kaplan", "Pourquoi Byzance ?"], ["Alain Ducellier", "Les Byzantins"]]),
  "ottoman-empire": shelf([["Caroline Finkel", "Osman’s Dream"], ["Marc David Baer", "The Ottomans"]], [["Robert Mantran (dir.)", "Histoire de l’Empire ottoman"], ["Gilles Veinstein", "Les Ottomans"]]),
  "france-england": shelf([["Robert and Isabelle Tombs", "That Sweet Enemy"], ["Jonathan Sumption", "The Hundred Years War"]], [["Georges Minois", "La Guerre de Cent Ans"], ["Robert et Isabelle Tombs", "La France et le Royaume-Uni. Des ennemis intimes"]]),
  "aztecs-incas": shelf([["Camilla Townsend", "Fifth Sun"], ["Terence N. D’Altroy", "The Incas"]], [["Camilla Townsend", "Le Cinquième Soleil"], ["Carmen Bernand", "Les Incas, peuple du Soleil"]]),
  "age-of-sail": shelf([["Sanjay Subrahmanyam", "The Career and Legend of Vasco da Gama"], ["J. H. Parry", "The Age of Reconnaissance"]], [["Romain Bertrand", "L’Histoire à parts égales"], ["Romain Bertrand", "Qui a fait le tour de quoi ?"]]),
  "columbian-exchange": shelf([["Alfred W. Crosby", "The Columbian Exchange"], ["Charles C. Mann", "1493"]], [["Charles C. Mann", "1493. Comment la découverte de l’Amérique a transformé le monde"], ["Serge Gruzinski", "Les Quatre Parties du monde"]]),
  "thread-silver": shelf([["Kris Lane", "Potosí"], ["Peter Gordon and Juan José Morales", "The Silver Way"]], [["Pierre Chaunu", "Les Philippines et le Pacifique des Ibériques"], ["Serge Gruzinski", "L’Aigle et le Dragon"]]),
  "thread-printing": shelf([["Andrew Pettegree", "The Book in the Renaissance"], ["Elizabeth Eisenstein", "The Printing Revolution in Early Modern Europe"]], [["Lucien Febvre et Henri-Jean Martin", "L’Apparition du livre"], ["Frédéric Barbier", "L’Europe de Gutenberg"]]),
  "journey-equiano": shelf([["Olaudah Equiano", "The Interesting Narrative"], ["Vincent Carretta", "Equiano, the African"]], [["Olaudah Equiano", "Ma véridique histoire"], ["Marcus Rediker", "À bord du négrier"]]),
  japan: shelf([["Marius B. Jansen", "The Making of Modern Japan"], ["Conrad Totman", "A History of Japan"]], [["Pierre-François Souyri", "Nouvelle histoire du Japon"], ["Pierre-François Souyri", "Moderne sans être occidental"]]),
  "renaissance-reformations": shelf([["Diarmaid MacCulloch", "Reformation"], ["Lyndal Roper", "Martin Luther"]], [["Lucien Febvre", "Un destin. Martin Luther"], ["Denis Crouzet", "La Nuit de la Saint-Barthélemy"]]),
  "slave-trades": shelf([["Marcus Rediker", "The Slave Ship"], ["David Eltis and David Richardson", "Atlas of the Transatlantic Slave Trade"]], [["Paulin Ismard (dir.)", "Les Mondes de l’esclavage"], ["Catherine Coquery-Vidrovitch", "Les Routes de l’esclavage"]]),
  "revolution-napoleon": shelf([["Peter McPhee", "Liberty or Death"], ["Laurent Dubois", "Avengers of the New World"]], [["Jean-Clément Martin", "Nouvelle histoire de la Révolution française"], ["Laurent Dubois", "Les Vengeurs du Nouveau Monde"]]),
  "industrial-revolution": shelf([["Robert C. Allen", "The British Industrial Revolution in Global Perspective"], ["Sven Beckert", "Empire of Cotton"]], [["François Jarrige et Thomas Le Roux", "La Contamination du monde"], ["Kenneth Pomeranz", "Une grande divergence"]]),
  "world-war-one": shelf([["Christopher Clark", "The Sleepwalkers"], ["Hew Strachan", "The First World War"]], [["Christopher Clark", "Les Somnambules"], ["Stéphane Audoin-Rouzeau et Annette Becker", "14-18, retrouver la Guerre"]]),
  "world-war-two": shelf([["Antony Beevor", "The Second World War"], ["Rana Mitter", "Forgotten Ally"]], [["Olivier Wieviorka", "Histoire totale de la Seconde Guerre mondiale"], ["Raul Hilberg", "La Destruction des Juifs d’Europe"]]),
  decolonization: shelf([["Frederick Cooper", "Africa since 1940"], ["Jan C. Jansen and Jürgen Osterhammel", "Decolonization: A Short History"]], [["Frederick Cooper", "L’Afrique depuis 1940"], ["Benjamin Stora", "Histoire de la guerre d’Algérie"]]),
  "space-race": shelf([["Asif A. Siddiqi", "Challenge to Apollo"], ["Michael Collins", "Carrying the Fire"]], [["Xavier Pasco", "Le Nouvel Âge spatial"], ["Alain Dupas", "La Nouvelle Conquête spatiale"]]),
  "cold-war": shelf([["Odd Arne Westad", "The Cold War: A World History"], ["Vladislav Zubok", "Collapse"]], [["Odd Arne Westad", "La Guerre froide globale"], ["André Fontaine", "Histoire de la guerre froide"]]),
};
