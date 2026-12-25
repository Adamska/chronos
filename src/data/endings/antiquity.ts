import { type Ending, ending } from "@/data/endings/types";

export const antiquityEndings: Readonly<Record<string, Ending>> = {
  mesopotamia: ending(
    [
      ["Rich silt and canals fed more people than the fields needed.", "Le limon et les canaux nourrissaient plus de monde que les champs n’en demandaient."],
      ["Temples and palaces counted that surplus, and counting became writing.", "Temples et palais comptaient ce surplus, et compter est devenu écrire."],
      ["Cities fell again and again, but script, law and star tables passed from one to the next.", "Les villes sont tombées souvent, mais l’écriture, le droit et l’astronomie passaient de l’une à l’autre."],
    ],
    [["Two rivers that needed shared canals", "Deux fleuves qui exigeaient des canaux communs"], ["No stone, wood or metal: everything had to be traded", "Ni pierre, ni bois, ni métal : il fallait tout échanger"]],
    [["Writing spreads across the Near East", "L’écriture gagne tout le Proche-Orient"], ["Our hours and minutes still count in sixties", "Nos heures et nos minutes comptent encore par soixante"]],
  ),
  "ancient-egypt": ending(
    [
      ["A flood that came almost every year fed the country and filled its granaries.", "Une crue presque toujours fidèle nourrissait le pays et remplissait ses greniers."],
      ["Deserts and cataracts kept most invaders away for centuries.", "Les déserts et les cataractes ont longtemps tenu les envahisseurs à distance."],
      ["When foreign kings came, many chose to rule as pharaohs.", "Quand des rois étrangers sont venus, beaucoup ont choisi de régner en pharaons."],
    ],
    [["The Nile, a road and a field at once", "Le Nil, route et champ à la fois"], ["A king seen as the guardian of order", "Un roi vu comme le gardien de l’ordre du monde"]],
    [["Alexandria becomes the Mediterranean’s great library", "Alexandrie devient la grande bibliothèque de la Méditerranée"], ["Egypt’s grain feeds Rome", "Le blé d’Égypte nourrit Rome"]],
  ),
  "greece-alexander": ending(
    [
      ["Hundreds of small cities competed in ships, sports, arts and war.", "Des centaines de petites cités rivalisaient par les navires, les jeux, les arts et la guerre."],
      ["Exhausted by fighting each other, they fell to Macedon.", "Épuisées par leurs guerres, elles sont tombées aux mains de la Macédoine."],
      ["Alexander broke Persia, and Greek became a common language from Egypt to Central Asia.", "Alexandre a brisé la Perse, et le grec est devenu une langue commune, de l’Égypte à l’Asie centrale."],
    ],
    [["Mountains that split the land, a sea that joined it", "Des montagnes qui séparent, une mer qui relie"], ["Long wars against Persia, then among Greeks", "De longues guerres contre la Perse, puis entre Grecs"]],
    [["New Greek cities from the Nile to the Oxus", "Des cités grecques nouvelles, du Nil à l’Oxus"], ["Rome inherits and spreads Greek culture", "Rome hérite de la culture grecque et la diffuse"]],
  ),
  "roman-empire": ending(
    [
      ["Rome turned beaten neighbours into allies, and some of them into citizens.", "Rome faisait de ses voisins vaincus des alliés, et parfois des citoyens."],
      ["Roads, ports and a paid army held the whole Mediterranean together.", "Routes, ports et armée de métier ont tenu ensemble toute la Méditerranée."],
      ["Conquest brought slaves and riches, but also the civil wars that ended the Republic.", "La conquête a apporté esclaves et richesses, mais aussi les guerres civiles qui ont tué la République."],
    ],
    [["A ford and a salt road on the Tiber", "Un gué et une route du sel sur le Tibre"], ["Deep reserves of soldiers among the Italian allies", "D’immenses réserves de soldats chez les alliés italiens"]],
    [["Latin gives birth to a family of languages", "Le latin donne naissance à une famille de langues"], ["Roman law still shapes many courts", "Le droit romain marque encore bien des tribunaux"]],
  ),
  "persian-empire": ending(
    [
      ["Persian kings let peoples keep their gods, laws and languages, in return for tribute and troops.", "Les rois perses laissaient aux peuples leurs dieux, leurs lois et leurs langues, contre un tribut et des soldats."],
      ["Roads, couriers and royal inspectors kept distant provinces within reach.", "Routes, courriers et inspecteurs royaux gardaient à portée les provinces lointaines."],
      ["The system outlived its makers: Alexander kept much of it.", "Le système a survécu à ses auteurs : Alexandre en a gardé l’essentiel."],
    ],
    [["Cyrus conquers three great kingdoms in twenty years", "Cyrus conquiert trois grands royaumes en vingt ans"], ["Darius sets fixed taxes and a common coin", "Darius fixe les impôts et frappe une monnaie commune"]],
    [["The Judeans rebuild the Temple in Jerusalem", "Les Judéens rebâtissent le Temple de Jérusalem"], ["Later empires copy the satrapies and the royal road", "D’autres empires copieront les satrapies et la route royale"]],
  ),
  "imperial-china": ending(
    [
      ["Shared writing let distant provinces read the same orders and the same books.", "Une même écriture permettait aux provinces lointaines de lire les mêmes ordres et les mêmes livres."],
      ["An administration of scholars could outlive the dynasty it served.", "Une administration de lettrés pouvait survivre à la dynastie qu’elle servait."],
      ["Canals moved southern rice to northern capitals, so whoever held them wanted the whole.", "Les canaux portaient le riz du sud aux capitales du nord : qui les tenait voulait le tout."],
    ],
    [["Qin breaks rival kingdoms and unifies the script", "Les Qin brisent les royaumes rivaux et unifient l’écriture"], ["Han emperors recruit by learning, not only by birth", "Les Han recrutent par le savoir, pas seulement par la naissance"]],
    [["The Song reunite most of the country in 979", "Les Song réunissent l’essentiel du pays en 979"], ["Script and Buddhism reach Korea and Japan", "L’écriture et le bouddhisme gagnent la Corée et le Japon"]],
  ),
  "fall-of-rome": ending(
    [
      ["In the West, taxes, armies and emperors slipped away over a century.", "En Occident, impôts, armées et empereurs ont disparu en un siècle."],
      ["The new kings kept Roman law, bishops and the Latin language.", "Les nouveaux rois ont gardé le droit romain, les évêques et la langue latine."],
      ["In the East, the empire never stopped calling itself Roman.", "En Orient, l’empire n’a jamais cessé de se dire romain."],
    ],
    [["Civil wars that emptied the frontiers", "Des guerres civiles qui vidaient les frontières"], ["The loss of African grain and taxes in 439", "La perte du blé et des impôts d’Afrique en 439"]],
    [["Frankish, Gothic and Lombard kingdoms", "Des royaumes francs, goths et lombards"], ["Constantinople carries the empire on for a thousand years", "Constantinople prolonge l’empire de mille ans"]],
  ),
  "silk-road": ending(
    [
      ["Few people crossed the whole route: goods changed hands from market to market.", "Peu de gens parcouraient toute la route : les biens passaient de main en main, de marché en marché."],
      ["Beliefs, crops, techniques and diseases travelled as well as silk.", "Les croyances, les plantes, les techniques et les maladies voyageaient autant que la soie."],
      ["The routes thrived whenever large empires kept the passes open.", "Les routes prospéraient quand de grands empires tenaient les cols ouverts."],
    ],
    [["Han China seeks horses and allies in the west", "La Chine des Han cherche des chevaux et des alliés à l’ouest"], ["Rome, Persia and India want silk and spices", "Rome, la Perse et l’Inde veulent soie et épices"]],
    [["Paper and Buddhism cross Asia", "Le papier et le bouddhisme traversent l’Asie"], ["Sea routes take over most of the trade", "Les routes maritimes prennent l’essentiel du commerce"]],
  ),
  "americas-before-1492": ending(
    [
      ["People of the Americas tamed maize, potatoes, cotton and cacao on their own.", "Les peuples d’Amérique ont domestiqué seuls le maïs, la pomme de terre, le coton et le cacao."],
      ["They built cities, wrote dates and used zero without any help from the Old World.", "Ils ont bâti des villes, écrit des dates et employé le zéro sans rien devoir à l’Ancien Monde."],
      ["Trade joined deserts, forests and mountains long before any European ship.", "Le commerce reliait déserts, forêts et montagnes bien avant le premier navire européen."],
    ],
    [["Rising seas cut the land link with Asia", "La montée des mers coupe le lien terrestre avec l’Asie"], ["No large animals to ride or yoke, except the llama", "Aucun grand animal de trait, hormis le lama comme porteur"]],
    [["Rich societies with no defence against Old World diseases", "Des sociétés riches, sans défense contre les maladies de l’Ancien Monde"], ["Crops that feed much of the planet today", "Des plantes qui nourrissent aujourd’hui une bonne part de la planète"]],
  ),
};
