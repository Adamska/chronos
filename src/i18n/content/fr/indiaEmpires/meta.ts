import type { CampaignMetaTranslation } from "@/i18n/contentTypes";

export const meta: CampaignMetaTranslation = {
  title: "Les empires de l’Inde",
  subtitle: "Des remords d’Ashoka au trône du Paon",
  summary:
    "Maintes fois, des souverains ont tenté de réunir les plaines de l’Indus et du Gange, le plateau du Deccan et les côtes du Sud. Suivez les routes, les cols et les vents de mousson qui ont fait et défait les empires des Maurya, des Gupta, des Chola, des sultans de Delhi, de Vijayanagara et des Moghols, de 321 av. J.-C. environ au sac de Delhi en 1739.",
  keywords: [
    "inde",
    "maurya",
    "ashoka",
    "kalinga",
    "gupta",
    "samudragupta",
    "aryabhata",
    "chola",
    "sultanat de delhi",
    "vijayanagara",
    "hampi",
    "empire moghol",
    "babur",
    "akbar",
    "taj mahal",
    "shah jahan",
    "aurangzeb",
    "shivaji",
    "marathes",
    "nader shah",
  ],
  chapters: {
    "india-ch-maurya": {
      title: "Le premier empire",
      caption: "Depuis Pataliputra, à la rencontre des rivières, Chandragupta Maurya réunit les plaines du Gange et de l’Indus.",
    },
    "india-ch-kalinga": {
      title: "Les remords d’Ashoka",
      caption: "Ashoka conquiert le Kalinga à un prix humain terrible, puis fait graver ses regrets dans la pierre.",
    },
    "india-ch-gupta": {
      title: "La cour des Gupta",
      caption: "Samudragupta descend la côte orientale et laisse son éloge sur un pilier d’Ashoka.",
    },
    "india-ch-chola": {
      title: "Le temple et la flotte",
      caption: "Le riz du delta de la Kaveri élève une tour de granit à Thanjavur et arme des navires pour le golfe du Bengale.",
    },
    "india-ch-delhi": {
      title: "Les sultans de Delhi",
      caption: "Entre désert et montagnes, Delhi devient la capitale d’un sultanat qui surveille la route du Khyber.",
    },
    "india-ch-vijayanagara": {
      title: "La cité de la victoire",
      caption: "Collines de granit, canaux et chevaux importés font vivre Vijayanagara, le grand royaume du Sud.",
    },
    "india-ch-panipat": {
      title: "Babur à Panipat",
      caption: "Canons, chariots et cavaliers livrent la plaine au nord de Delhi à un prince qui avait perdu Samarcande.",
    },
    "india-ch-taj": {
      title: "Du marbre sur la Yamuna",
      caption: "À Agra, des milliers d’ouvriers élèvent le tombeau de Mumtaz Mahal, payé par les champs et le commerce de l’empire.",
    },
    "india-ch-nader": {
      title: "Le trône emporté",
      caption: "Nader Shah entre dans Delhi, ses troupes tuent des milliers d’habitants, et le trône du Paon part pour l’Iran.",
    },
  },
  arcs: {
    "india-arc-royal-road": { label: "La route royale de Pataliputra à Taxila", cargo: ["envoyés", "impôts", "éléphants"] },
    "india-arc-kalinga": { label: "L’armée d’Ashoka marche sur le Kalinga" },
    "india-arc-lanka": {
      label: "Les moines et l’arbre de la Bodhi vers Lanka",
      cargo: ["enseignement bouddhique", "bouture de l’arbre de la Bodhi"],
    },
    "india-arc-pepper": {
      label: "Les navires de la mousson, de la mer Rouge à Muziris",
      cargo: ["or", "vin", "poivre", "perles"],
    },
    "india-arc-karakoram": {
      label: "Moines et marchands par le Karakoram",
      cargo: ["textes bouddhiques", "images", "soie"],
    },
    "india-arc-samudragupta": { label: "La campagne de Samudragupta dans le Sud" },
    "india-arc-chola-fleet": { label: "La flotte chola traverse le golfe du Bengale", cargo: ["soldats", "éléphants"] },
    "india-arc-ghurid": { label: "Les Ghorides, de Ghazni à Delhi", cargo: ["archers à cheval"] },
    "india-arc-daulatabad": {
      label: "L’exode forcé de Delhi à Daulatabad",
      cargo: ["fonctionnaires", "familles", "trésor"],
    },
    "india-arc-horses": {
      label: "Les chevaux de guerre, d’Ormuz à Vijayanagara",
      cargo: ["chevaux", "coton", "poivre"],
    },
    "india-arc-timur": { label: "Le raid de Tamerlan sur Delhi" },
    "india-arc-babur": { label: "Babur descend de Kaboul", cargo: ["mousquets", "canons", "chevaux"] },
    "india-arc-talikota": { label: "Les sultans marchent sur Vijayanagara" },
    "india-arc-surat": { label: "Les étoffes du Gujarat vers le Golfe", cargo: ["cotonnades", "indigo", "argent"] },
    "india-arc-aurangzeb": { label: "Aurangzeb s’installe au Deccan", cargo: ["canons de siège", "camp impérial"] },
    "india-arc-nader": { label: "La marche de Nader Shah sur Delhi", cargo: ["cavalerie", "canons légers à pivot"] },
  },
  territories: {
    "india-terr-maurya": { name: "L’Empire maurya sous Ashoka" },
    "india-terr-kushan": { name: "Empire kouchan" },
    "india-terr-gupta": { name: "Empire gupta" },
    "india-terr-chola": { name: "Empire chola" },
    "india-terr-delhi": { name: "Sultanat de Delhi" },
    "india-terr-vijayanagara": { name: "Empire de Vijayanagara" },
    "india-terr-mughal-akbar": { name: "L’Empire moghol sous Akbar et ses héritiers" },
    "india-terr-mughal-aurangzeb": { name: "L’Empire moghol près de sa plus grande étendue" },
    "india-terr-maratha": { name: "Le royaume marathe de Shivaji" },
  },
};
