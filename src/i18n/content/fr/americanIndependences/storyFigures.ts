import type { FigureTranslation } from "@/i18n/contentTypes";

export const figures: Readonly<Record<string, FigureTranslation>> = {
  "indep-fig-washington": {
    role: "Chef de l’armée continentale, premier président des États-Unis",
    places: [
      { place: "Mount Vernon, Virginie", note: "S’installe comme planteur\u00a0; plus de 300 esclaves vivent sur le domaine en 1799." },
      { place: "Cambridge, près de Boston", note: "Prend la tête d’une armée de fermiers à court de poudre." },
      { place: "Fleuve Delaware", note: "Traverse le fleuve gelé la nuit de Noël et sauve une cause mourante." },
      { place: "Yorktown, Virginie", note: "Reçoit avec ses alliés français la capitulation d’une armée britannique." },
      { place: "New York", note: "Prête serment comme premier président." },
      { place: "Mount Vernon", note: "Meurt en affranchissant par testament ses propres esclaves, après la mort de sa femme." },
    ],
  },
  "indep-fig-cornplanter": {
    role: "Chef de guerre et diplomate sénéca",
    places: [
      { place: "Canawaugus, rivière Genesee", note: "Naît vers cette date d’une mère sénéca\u00a0; il se nomme Gayentwahgeh." },
      { place: "Newtown", note: "Affronte l’armée de Sullivan en marche vers les villes sénécas." },
      { place: "Fort Stanwix", note: "Signe sous la pression un traité qui cède les terres de l’Ouest\u00a0; bien des Sénécas ne le lui pardonnent pas." },
      { place: "Philadelphie", note: "Dit à Washington que son peuple l’appelle le destructeur de villes." },
      { place: "Rivière Allegheny, Pennsylvanie", note: "Meurt sur ses terres\u00a0; un barrage les a noyées dans les années 1960." },
    ],
  },
  "indep-fig-micaela": {
    role: "Stratège de la grande rébellion andine",
    places: [
      { place: "Pampamarca, Pérou", note: "Naît dans un village au sud de Cuzco\u00a0; elle parle mieux le quechua que l’espagnol." },
      { place: "Surimana et Tungasuca", note: "Épouse José Gabriel Condorcanqui et dirige avec lui l’entreprise de mules." },
      { place: "Tungasuca", note: "Organise les vivres, l’argent, les messagers et les gardes de l’armée rebelle." },
      { place: "Grand-place, Cuzco", note: "Exécutée avec son mari et son fils après avoir refusé de livrer des noms." },
    ],
  },
  "indep-fig-morelos": {
    role: "Prêtre et général de l’indépendance mexicaine",
    places: [
      { place: "Valladolid, aujourd’hui Morelia", note: "Naît dans une famille métisse de charpentier\u00a0; la ville porte aujourd’hui son nom." },
      { place: "Carácuaro", note: "Curé d’une paroisse pauvre des terres chaudes." },
      { place: "Cuautla", note: "Résiste à un siège de plus de deux mois, puis s’échappe de nuit." },
      { place: "Chilpancingo", note: "Se dit serviteur de la nation et refuse le titre d’Altesse." },
      { place: "San Cristóbal Ecatepec", note: "Fusillé après un procès devant l’Inquisition." },
    ],
  },
  "indep-fig-bolivar": {
    role: "Général vénézuélien surnommé le Libertador",
    places: [
      { place: "Caracas", note: "Naît dans une riche famille créole, propriétaire de plantations et d’esclaves." },
      { place: "Kingston, Jamaïque", note: "Écrit sa lettre la plus célèbre en fuyant ses créanciers et un assassin." },
      { place: "Les Cayes, Haïti", note: "Prend la mer avec les armes de Pétion et promet la liberté aux esclaves qui le rejoignent." },
      { place: "Boyacá", note: "Gagne la bataille qui ouvre la route de Bogotá." },
      { place: "Guayaquil", note: "Rencontre San Martín et prend en main la guerre du Pérou." },
      { place: "Bogotá", note: "Échappe à des assassins par une fenêtre, grâce à Manuela Sáenz." },
      { place: "Santa Marta, Colombie", note: "Meurt de maladie à quarante-sept ans, pauvre et amer." },
    ],
  },
  "indep-fig-san-martin": {
    role: "Général qui libéra le Chili et entra à Lima",
    places: [
      { place: "Yapeyú, Río de la Plata", note: "Naît dans une ancienne mission jésuite, en pays guarani." },
      { place: "Bailén, Espagne", note: "Combat Napoléon comme officier de l’armée espagnole." },
      { place: "Mendoza", note: "Gouverneur du Cuyo, il fait de toute la province l’atelier de son armée." },
      { place: "Chacabuco, Chili", note: "Gagne Santiago après trois semaines dans la montagne." },
      { place: "Lima", note: "Proclame l’indépendance du Pérou le 28 juillet." },
      { place: "Guayaquil", note: "Laisse le champ libre à Bolivar après deux jours d’entretiens." },
      { place: "Boulogne-sur-Mer, France", note: "Meurt en exil, presque aveugle, auprès de sa fille." },
    ],
  },
};
