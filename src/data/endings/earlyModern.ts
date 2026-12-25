import { type Ending, ending } from "@/data/endings/types";

export const earlyModernEndings: Readonly<Record<string, Ending>> = {
  "ottoman-empire": ending(
    [
      ["The sultans welcomed talent from every people and faith, often by force.", "Les sultans ont pris les talents de tous les peuples et de toutes les fois, souvent par la force."],
      ["They held the straits, where Asia meets Europe and two seas join.", "Ils tenaient les détroits, là où l’Asie touche l’Europe et où deux mers se rejoignent."],
      ["When conquest stopped, the empire changed its way of ruling and lived on until 1922.", "Quand la conquête s’est arrêtée, l’empire a changé de méthode et a vécu jusqu’en 1922."],
    ],
    [["A weakened Byzantium next door", "Un voisin byzantin affaibli"], ["Gunpowder and a standing army, the Janissaries", "La poudre et une armée permanente, les janissaires"]],
    [["Jews expelled from Spain find refuge", "Les Juifs chassés d’Espagne trouvent refuge"], ["The Balkans and the Middle East share centuries of history", "Les Balkans et le Moyen-Orient partagent des siècles d’histoire"]],
  ),
  "france-england": ending(
    [
      ["After 1066 the king of England was also a great lord in France.", "Après 1066, le roi d’Angleterre était aussi un grand seigneur en France."],
      ["The quarrel over land became a quarrel over a crown, then over the seas.", "La querelle de terres est devenue une querelle de couronne, puis une rivalité sur les mers."],
      ["Fighting each other, both peoples learned to see themselves as nations.", "En se combattant, les deux peuples ont appris à se voir comme des nations."],
    ],
    [["A Norman duke becomes king of England", "Un duc normand devient roi d’Angleterre"], ["Wool, wine and later sugar to fight over", "La laine, le vin, puis le sucre à se disputer"]],
    [["Thousands of French words in English", "Des milliers de mots français dans l’anglais"], ["The Entente Cordiale of 1904", "L’Entente cordiale de 1904"]],
  ),
  "aztecs-incas": ending(
    [
      ["Organised labour, tribute and careful accounts did the work of machines.", "Le travail organisé, le tribut et des comptes précis tenaient lieu de machines."],
      ["Lake gardens and mountain terraces fed millions of people.", "Des jardins sur l’eau et des terrasses en montagne nourrissaient des millions de personnes."],
      ["Smallpox, and rivals who joined the Spanish, brought both empires down.", "La variole et des peuples rivaux alliés aux Espagnols ont abattu les deux empires."],
    ],
    [["Maize and potatoes that yielded large harvests", "Le maïs et la pomme de terre aux récoltes abondantes"], ["Alliances and roads that joined distant valleys", "Des alliances et des routes qui liaient des vallées lointaines"]],
    [["Silver from the Andes changes world trade", "L’argent des Andes change le commerce mondial"], ["Nahuatl and Quechua are still spoken by millions", "Le nahuatl et le quechua sont encore parlés par des millions de gens"]],
  ),
  "age-of-sail": ending(
    [
      ["Sailors learned to use the winds of every ocean, often with local pilots.", "Les marins ont appris à se servir des vents de chaque océan, souvent grâce à des pilotes locaux."],
      ["Spices and silver enriched a few ports and companies in Europe.", "Les épices et l’argent ont enrichi quelques ports et compagnies d’Europe."],
      ["The cost was conquest, epidemics and the deportation of millions of Africans.", "Le prix fut la conquête, les épidémies et la déportation de millions d’Africains."],
    ],
    [["The search for a sea road to spices and gold", "La recherche d’une route maritime vers les épices et l’or"], ["Better ships, compasses and cannon", "De meilleurs navires, la boussole et les canons"]],
    [["A single web of trade around the globe", "Un seul réseau de commerce autour du globe"], ["Colonial empires on every continent", "Des empires coloniaux sur tous les continents"]],
  ),
  "columbian-exchange": ending(
    [
      ["Maize, potatoes, tomatoes, cassava and chillies left America for the whole world.", "Le maïs, la pomme de terre, la tomate, le manioc et le piment ont quitté l’Amérique pour le monde entier."],
      ["Horses, wheat, cattle and above all diseases came the other way.", "Les chevaux, le blé, le bétail et surtout les maladies sont venus dans l’autre sens."],
      ["New foods helped populations grow, while Indigenous America lost most of its people.", "Les nouvelles plantes ont fait croître des populations, quand l’Amérique autochtone perdait l’essentiel de la sienne."],
    ],
    [["Two worlds apart for ten thousand years", "Deux mondes séparés pendant dix mille ans"], ["Ships that crossed the Atlantic every year", "Des navires qui traversaient l’Atlantique chaque année"]],
    [["Sugar and tobacco drive the slave trade", "Le sucre et le tabac nourrissent la traite"], ["Italian tomatoes, Irish potatoes, Thai chillies", "La tomate italienne, la patate irlandaise, le piment thaï"]],
  ),
  "thread-silver": ending(
    [
      ["China asked for its taxes in silver, and Potosí had more of it than anywhere.", "La Chine réclamait ses impôts en argent, et Potosí en avait plus que nulle part ailleurs."],
      ["The metal crossed both the Atlantic and the Pacific to pay for silk and spices.", "Le métal traversait l’Atlantique et le Pacifique pour payer la soie et les épices."],
      ["Andean workers paid for it with their health and often with their lives.", "Les travailleurs andins l’ont payé de leur santé, et souvent de leur vie."],
    ],
    [["Mercury makes poor ores worth mining", "Le mercure rend rentables les minerais pauvres"], ["Ming taxes move to silver", "Les impôts des Ming passent à l’argent"]],
    [["Manila joins America to Asia from 1571", "Manille relie l’Amérique à l’Asie dès 1571"], ["Rising prices from Seville to Istanbul", "Une hausse des prix, de Séville à Istanbul"]],
  ),
  "thread-printing": ending(
    [
      ["A book that took months to copy could be printed by the hundred.", "Un livre qu’on mettait des mois à copier pouvait s’imprimer par centaines."],
      ["Readers, errors, news and quarrels all multiplied.", "Les lecteurs, les erreurs, les nouvelles et les querelles se sont multipliés."],
      ["Metal type was born in Korea; in Europe it met short alphabets and a hungry market.", "Le caractère métallique est né en Corée ; en Europe, il a trouvé des alphabets courts et un marché avide."],
    ],
    [["Cheap paper from Italian and German mills", "Le papier bon marché des moulins italiens et allemands"], ["Universities and merchants asking for books", "Des universités et des marchands qui réclamaient des livres"]],
    [["Luther’s theses cross Germany in weeks", "Les thèses de Luther traversent l’Allemagne en quelques semaines"], ["Standard spellings and national languages", "Des orthographes fixées et des langues nationales"]],
  ),
  "journey-equiano": ending(
    [
      ["He gave a name and a voice to people the trade counted as cargo.", "Il a donné un nom et une voix à ceux que la traite comptait comme une cargaison."],
      ["His book sold well, and he toured Britain and Ireland to speak.", "Son livre s’est bien vendu, et il a parcouru la Grande-Bretagne et l’Irlande pour parler."],
      ["Petitions, boycotts and revolts in the colonies made the trade hard to defend.", "Pétitions, boycotts et révoltes dans les colonies ont rendu la traite difficile à défendre."],
    ],
    [["An Atlantic economy built on captives", "Une économie atlantique fondée sur les captifs"], ["The scandal of the Zong", "Le scandale du Zong"]],
    [["Britain ends its slave trade in 1807", "La Grande-Bretagne met fin à sa traite en 1807"], ["A model for later memoirs of the enslaved", "Un modèle pour les récits d’esclaves à venir"]],
  ),
  japan: ending(
    [
      ["Japan borrowed script, faith and laws from Korea and China, and made them its own.", "Le Japon a emprunté à la Corée et à la Chine l’écriture, la foi et les lois, puis les a faites siennes."],
      ["Two centuries of peace built cities, roads and widespread schooling.", "Deux siècles de paix ont bâti des villes, des routes et une instruction répandue."],
      ["When foreign warships came, new rulers copied the empires they feared.", "Quand les navires de guerre étrangers sont venus, les nouveaux dirigeants ont copié les empires qu’ils redoutaient."],
    ],
    [["Seas wide enough to protect, narrow enough to cross", "Des mers assez larges pour protéger, assez étroites pour passer"], ["Perry’s steamships force the ports open", "Les vapeurs de Perry forcent l’ouverture des ports"]],
    [["Korea and Taiwan are colonised", "La Corée et Taïwan sont colonisées"], ["Defeat of Russia in 1905 stuns the world", "La défaite de la Russie en 1905 stupéfie le monde"]],
  ),
  "renaissance-reformations": ending(
    [
      ["Presses carried the quarrel to towns and villages faster than any council could answer.", "Les presses portaient la querelle dans les villes et les villages plus vite qu’aucun concile ne pouvait répondre."],
      ["Rulers chose sides, for faith and also for land and power.", "Les princes ont choisi leur camp, pour la foi mais aussi pour les terres et le pouvoir."],
      ["After a century of war, states learned to live with more than one Church.", "Après un siècle de guerres, les États ont appris à vivre avec plus d’une Église."],
    ],
    [["Humanists return to the original texts", "Les humanistes reviennent aux textes d’origine"], ["Anger at the sale of indulgences", "La colère contre la vente des indulgences"]],
    [["Westphalia sets rules between states", "La Westphalie fixe des règles entre États"], ["Refugees carry skills and ideas to new countries", "Des réfugiés portent leurs savoirs vers d’autres pays"]],
  ),
  "slave-trades": ending(
    [
      ["They resisted everywhere: on the ships, in the fields, in court and in books.", "Ils ont résisté partout : sur les navires, dans les champs, devant les tribunaux et dans les livres."],
      ["Free communities in the hills and the revolution in Haiti showed that the system could fall.", "Des communautés libres dans les collines et la révolution d’Haïti ont montré que le système pouvait tomber."],
      ["Laws ended slavery one country at a time, mostly without repairing the harm.", "Les lois ont mis fin à l’esclavage pays après pays, le plus souvent sans réparer le tort."],
    ],
    [["Demand for sugar, cotton, gold and servants", "La demande de sucre, de coton, d’or et de domestiques"], ["Wars and raids that produced captives", "Des guerres et des razzias qui faisaient des captifs"]],
    [["African cultures reshape the Americas", "Les cultures africaines transforment les Amériques"], ["Racism that outlived the laws", "Un racisme qui a survécu aux lois"]],
  ),
};
