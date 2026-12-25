export const CREDIT_OVERRIDES: Readonly<Record<string, string>> = {
  "islamic-golden-age": "Yahya al-Wasiti",
  "thread-paper": "",
  "bantu-expansion": "Jan Derk",
  "aztecs-incas": "Thomas Kole",
  "thread-numerals": "",
  "silk-road": "Abraham Cresques",
  "ancient-egypt": "",
  "world-war-two": "Robert F. Sargent",
  "journey-zheng-he": "Shen Du",
  "thread-silver": "Mhwater",
  "southeast-asia": "Florian Widmer",
};

export interface CoverSource {
  readonly file: string;
  readonly title: { readonly en: string; readonly fr: string };
  readonly focus?: readonly [x: number, y: number];
}

const cover = (en: string, fr: string, file: string, x = 0.5, y = 0.5): CoverSource => ({ title: { en, fr }, file, focus: [x, y] });

export const COVER_SOURCES: Readonly<Record<string, CoverSource>> = {
  "roman-empire": cover("Pollice Verso, 1872", "Pollice Verso, 1872", "Jean-Leon Gerome Pollice Verso.jpg"),
  "ancient-egypt": cover("The weighing of the heart, Papyrus of Hunefer, c. 1275 BCE", "La pesée du cœur, papyrus de Hounefer, vers 1275 av. J.-C.", "El pesado del corazón en el Papiro de Hunefer.jpg"),
  "france-england": cover("The Battle of Agincourt, fifteenth-century miniature", "La bataille d’Azincourt, miniature du XVe siècle", "Schlacht von Azincourt.jpg"),
  "revolution-napoleon": cover("The Battle of Austerlitz, 1810", "La Bataille d’Austerlitz, 1810", "La bataille d'Austerlitz. 2 decembre 1805 (François Gérard).jpg", 0.62),
  mesopotamia: cover("The Standard of Ur, c. 2500 BCE, British Museum", "L’étendard d’Ur, vers 2500 av. J.-C., British Museum", "Denis Bourez - British Museum, London (8747049029) (2).jpg"),
  "greece-alexander": cover("The Alexander Mosaic, Pompeii, c. 100 BCE", "La mosaïque d’Alexandre, Pompéi, vers 100 av. J.-C.", "Battle of Issus mosaic - Museo Archeologico Nazionale - Naples 2013-05-16 16-25-06 BW.jpg", 0.55),
  "persian-empire": cover("Glazed-brick archers from the palace of Susa", "Archers en briques émaillées du palais de Suse", "Persian warriors from Berlin Museum.jpg"),
  "imperial-china": cover("The Night Revels of Han Xizai, after Gu Hongzhong", "Les Plaisirs nocturnes de Han Xizai, d’après Gu Hongzhong", "Gu Hongzhong's Night Revels 1 edit (cropped2) (cropped) (cropped).jpg"),
  vikings: cover("A Viking fleet, manuscript of Saint-Aubin, c. 1100", "Une flotte viking, manuscrit de Saint-Aubin, vers 1100", "Viking attack on Guérande, from a Saint-Aubin MS.jpg", 0.5, 0.45),
  crusades: cover("The siege of Antioch, fifteenth-century miniature", "Le siège d’Antioche, miniature du XVe siècle", "SiegeofAntioch.jpeg", 0.5, 0.35),
  "west-african-empires": cover("Mansa Musa in the Catalan Atlas, 1375", "Mansa Moussa dans l’Atlas catalan, 1375", "Catalan Atlas BNF Sheet 6 Mansa Musa (cropped).jpg", 0.5, 0.2),
  "ottoman-empire": cover("The siege of Constantinople, miniature, after 1455", "Le siège de Constantinople, miniature, après 1455", "Le siège de Constantinople (1453) by Jean Le Tavernier after 1455.jpg", 0.5, 0.35),
  "aztecs-incas": cover("Tenochtitlan in 1518, digital reconstruction", "Tenochtitlan en 1518, reconstitution numérique", "Vista completa de Tenochtitlán.jpg"),
  "world-war-one": cover("The Menin Road, 1919", "La Route de Menin, 1919", "The Menin Road.jpg"),
  "world-war-two": cover("Into the Jaws of Death, Omaha Beach, 6 June 1944", "Omaha Beach, 6 juin 1944", "Into the Jaws of Death 23-0455M edit.jpg"),
  decolonization: cover("Plenary session of the Bandung Conference, 1955", "Séance plénière de la conférence de Bandung, 1955", "Plenary session during the Bandung Conference.png"),
  "silk-road": cover("Marco Polo’s caravan, Catalan Atlas, 1375", "La caravane de Marco Polo, Atlas catalan, 1375", "Caravane Marco Polo.jpg"),
  "islamic-golden-age": cover("Scholars in a library, Maqamat of al-Hariri, 1237", "Savants dans une bibliothèque, Maqamat d’al-Hariri, 1237", "Maqamat hariri.jpg", 0.5, 0.75),
  "age-of-sail": cover("The Battle of Scheveningen, c. 1654", "La Bataille de Scheveningen, vers 1654", "Battle of Scheveningen (Slag bij Ter Heijde)(Jan Abrahamsz. Beerstraten).jpg"),
  "fall-of-rome": cover("Genseric’s invasion of Rome, 1830s", "Le Sac de Rome par Genséric, années 1830", "Genseric sacking rome 456.jpg"),
  "industrial-revolution": cover("Coalbrookdale by Night, 1801", "Coalbrookdale de nuit, 1801", "Philipp Jakob Loutherbourg d. J. 002.jpg"),
  "space-race": cover("Buzz Aldrin on the Moon, 20 July 1969", "Buzz Aldrin sur la Lune, 20 juillet 1969", "A Man on the Moon, AS11-40-5903 (cropped).jpg", 0.5, 0),
  "mongol-empire": cover("The siege of Baghdad in 1258, Persian miniature", "Le siège de Bagdad en 1258, miniature persane", "Bagdad1258.jpg", 0.5, 0.45),
  "bantu-expansion": cover("The Great Enclosure, Great Zimbabwe", "Le Grand Enclos, Grand Zimbabwe", "Great-Zimbabwe-2.jpg"),
  "polynesian-voyaging": cover("The voyaging canoe Hōkūleʻa, 2009", "La pirogue de voyage Hōkūleʻa, 2009", "Hokule'aSailing2009.jpg", 0.5, 0.6),
  "columbian-exchange": cover("Still life with Brazilian fruit, seventeenth century", "Nature morte aux fruits du Brésil, XVIIe siècle", "Albert Eckhout 1610-1666 Brazilian fruits.jpg", 0.5, 0.7),
  "indian-ocean-world": cover("A sheet of al-Idrisi’s world map, 1154", "Une feuille de la carte du monde d’al-Idrisi, 1154", "89v 90r نزهة المشتاق Arabe 2221 BNF.jpg"),
  "thread-silver": cover("Cerro Rico above Potosí, Bolivia", "Le Cerro Rico au-dessus de Potosí, Bolivie", "Cerro ricco.jpg"),
  "thread-numerals": cover("Arithmetic, from Gregor Reisch’s Margarita Philosophica, 1508", "L’Arithmétique, dans la Margarita Philosophica de Gregor Reisch, 1508", "Gregor Reisch, Margarita Philosophica, 1508 (1230x1615).png", 0.5, 0.5),
  "thread-plague": cover("The Triumph of Death, c. 1562", "Le Triomphe de la Mort, vers 1562", "The Triumph of Death by Pieter Bruegel the Elder.jpg"),
  "thread-paper": cover("The Diamond Sutra, printed on paper in 868", "Le Sūtra du Diamant, imprimé sur papier en 868", "Jingangjing.jpg"),
  "thread-printing": cover("A printer’s workshop, woodcut, 1568", "Un atelier d’imprimeur, gravure sur bois, 1568", "Printer in 1568-ce.png", 0.5, 0.35),
  "journey-xuanzang": cover("Xuanzang carrying scrolls, fourteenth century", "Xuanzang portant des manuscrits, XIVe siècle", "Xuanzang w.jpg", 0.5, 0.16),
  "journey-ibn-battuta": cover("Arrival of a caravan outside a Moroccan city, c. 1882", "Arrivée d’une caravane devant une ville du Maroc, vers 1882", "Weeks Edwin Lord Arrival of a Caravan Outside The City of Morocco.jpg"),
  "journey-zheng-he": cover("The tribute giraffe, painting, 1414", "La girafe offerte en tribut, peinture, 1414", "ShenDuGiraffePainting.jpg", 0.5, 0.52),
  "journey-equiano": cover("Olaudah Equiano, frontispiece of his memoir, 1789", "Olaudah Equiano, frontispice de ses mémoires, 1789", "Olaudah Equiano - Project Gutenberg eText 15399 (cropped).png", 0.5, 0.25),
  "india-empires": cover("The Taj Mahal at Agra, painted by Edwin Lord Weeks, 1883", "Le Taj Mahal à Agra, peint par Edwin Lord Weeks, 1883", "Edwin Lord Weeks - The Taj Mahal - Walters 37316.jpg"),
  "southeast-asia": cover("Angkor Wat reflected in its pond, Cambodia", "Angkor Vat se reflétant dans son bassin, Cambodge", "Reflection (46771718).jpeg"),
  byzantium: cover("Hagia Sophia at dusk, Istanbul", "Sainte-Sophie au crépuscule, Istanbul", "Hagia Sophia (Aya Sofya) - Istanbul (2130066684).jpg"),
  "americas-before-1492": cover("The Pyramid of the Sun and the Avenue of the Dead, Teotihuacan", "La pyramide du Soleil et l’allée des Morts, Teotihuacan", "Teotihuacan, Pyramid of the Sun and Avenue of the Dead (20686678965).jpg"),
  japan: cover("The Battle of Sekigahara, folding screen", "La bataille de Sekigahara, paravent", "Sekigahara Kassen Byōbu-zu (Gifu History Museum).jpg"),
  "renaissance-reformations": cover("The School of Athens, Raphael, 1509–1511", "L’École d’Athènes, Raphaël, 1509-1511", "\"The School of Athens\" by Raffaello Sanzio da Urbino.jpg"),
  "slave-trades": cover("The Slave Ship, J. M. W. Turner, 1840", "Le Négrier, J. M. W. Turner, 1840", "Slave-ship.jpg"),
  "cold-war": cover("Guards on top of the Berlin Wall, 28 December 1989", "Gardes au sommet du mur de Berlin, 28 décembre 1989", "0595 1989 Berlin Mauer (28 dec) (14121968048).jpg"),
};
