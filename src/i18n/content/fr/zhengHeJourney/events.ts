import type { EventTranslation } from "@/i18n/contentTypes";

export const events: Readonly<Record<string, EventTranslation>> = {
  "zhenghe-nanjing": {
    title: "Les navires du trésor quittent Nankin",
    place: "Chantier naval de Longjiang, Nankin",
    summary:
      "L’empereur Yongle, qui s’était emparé du trône en 1402, fit construire une immense flotte pour projeter la puissance Ming outre-mer. En 1405, Zheng He, eunuque né dans une famille musulmane et commandant de confiance, prit la tête de la première expédition avec quelque 27 000 hommes.",
    whyHere:
      "Nankin, alors capitale des Ming, s’étend sur le cours inférieur du Yangzi, assez profond pour les grands navires et pourtant, loin en amont, à l’abri des typhons et des pirates. Le bois flotté sur le fleuve et la main-d’œuvre d’une région capitale alimentaient des chantiers d’une ampleur qu’aucun port ne pouvait égaler.",
  },
  "zhenghe-champa": {
    title: "Première escale au Champa",
    place: "Quy Nhon (Vijaya), Champa",
    summary:
      "Après s’être rassemblée à l’embouchure du Yangzi et sur la côte du Fujian, la flotte fit sa première escale étrangère dans le royaume du Champa, qui devint l’étape inaugurale de chaque expédition.",
    whyHere:
      "La mousson d’hiver, soufflant du nord-est, menait les navires du Fujian le long des côtes du Vietnam en une dizaine de jours. Les ports du Champa constituaient la première escale naturelle avant la traversée de la mer de Chine méridionale.",
  },
  "zhenghe-java": {
    title: "Pris dans une guerre civile javanaise",
    place: "Est de Java, Majapahit",
    summary:
      "La flotte ayant débarqué à Java en pleine guerre entre deux rois rivaux de Majapahit, quelque 170 de ses hommes furent tués. Le roi victorieux envoya plus tard des émissaires présenter ses excuses et verser une compensation à la cour Ming.",
    whyHere:
      "Les ports de la côte nord de Java concentraient le riz de l’intérieur volcanique et les épices des îles orientales. Qui les contrôlait tenait la grande route des Moluques, ce qui faisait de Java une puissance avec laquelle la flotte devait compter.",
  },
  "zhenghe-palembang": {
    title: "La défaite de Chen Zuyi",
    place: "Palembang, Sumatra",
    summary:
      "Au retour de la première expédition, la flotte anéantit les forces de Chen Zuyi, homme fort chinois de Palembang, que les Ming qualifiaient de pirate. Capturé, il fut exécuté à Nankin.",
    whyHere:
      "Palembang se trouve en amont sur la Musi, près de l’accès méridional au détroit de Malacca et au détroit de la Sonde. Cette position permettait à qui la tenait de piller, ou de taxer, toute la navigation entre la Chine et l’océan Indien.",
  },
  "zhenghe-malacca": {
    title: "Un dépôt fortifié à Malacca",
    place: "Malacca, péninsule Malaise",
    summary:
      "Zheng He confirma la protection des Ming au jeune port de Malacca face au Siam et y établit un dépôt entouré d’une palissade. Les flottes y entreposaient leurs marchandises et s’y regroupaient en attendant le renversement de la mousson.",
    whyHere:
      "Malacca occupe le goulet du détroit du même nom, entre les régimes de mousson de la mer de Chine méridionale et du golfe du Bengale. Navires chinois et indiens devaient y attendre que les vents tournent, ce qui en faisait la charnière de toute la route.",
  },
  "zhenghe-galle": {
    title: "La stèle trilingue et la guerre à Ceylan",
    place: "Galle, Ceylan",
    summary:
      "Zheng He fit ériger une stèle, datée de 1409, honorant le Bouddha, Allah et une divinité hindoue tamoule, en chinois, en persan et en tamoul. En 1411, ses troupes vainquirent Alagakkonara, souverain de Ceylan, et l’emmenèrent captif à Nankin.",
    whyHere:
      "Ceylan se trouve là où les navires qui traversent le golfe du Bengale contournent le sud de l’Inde, et ses ports accueillaient des marchands de toutes confessions. Une même pierre s’adressant aux bouddhistes, aux musulmans et aux hindous reflète ce brassage.",
  },
  "zhenghe-hormuz": {
    title: "Jusqu’au golfe Persique, à Ormuz",
    place: "Ormuz, golfe Persique",
    summary:
      "La quatrième expédition poussa au-delà de l’Inde jusqu’à Ormuz, le grand emporium situé à l’entrée du golfe Persique. L’interprète musulman Ma Huan décrivit ses marchés regorgeant de perles, de gemmes et de marchandises venues de toute l’Asie.",
    whyHere:
      "Ormuz est une île aride qui commande l’étroit détroit menant au golfe Persique. Son port reliait le commerce de mousson de l’océan Indien aux routes caravanières de la Perse et de l’Asie centrale.",
  },
  "zhenghe-semudera": {
    title: "Intervention à Semudera",
    place: "Semudera (Samudera Pasai), nord de Sumatra",
    summary:
      "Au retour d’Ormuz, la flotte intervint dans une querelle de succession à Semudera, vainquit le rebelle Sekandar et l’emmena en Chine. L’épisode montre comment les expéditions soutenaient par la force les souverains qui avaient la faveur des Ming.",
    whyHere:
      "Semudera, près de la pointe nord de Sumatra, était la dernière escale avant la traversée en haute mer du golfe du Bengale vers Ceylan. Les flottes s’y rassemblaient en attendant le renversement de la mousson.",
  },
  "zhenghe-aden": {
    title: "Les présents du sultan d’Aden",
    place: "Aden, Yémen rasoulide",
    summary:
      "Des escadres de la cinquième expédition et des suivantes firent escale à Aden, où le sultan rasoulide reçut les envoyés Ming et renvoya un tribut comprenant des animaux exotiques d’Afrique.",
    whyHere:
      "Le port d’Aden, abrité dans le cratère d’un volcan éteint, garde l’entrée de la mer Rouge. Les navires à destination de l’Égypte ou de l’Afrique de l’Est passaient devant lui, ce qui en faisait un lieu de rencontre naturel du commerce de l’océan Indien.",
  },
  "zhenghe-malindi": {
    title: "La girafe de Malindi",
    place: "Malindi, côte swahilie",
    summary:
      "Malindi avait envoyé en Chine, en 1415, une girafe que la cour salua comme le qilin mythique, signe de la faveur du Ciel. La cinquième expédition raccompagna ses envoyés chez eux, menant ainsi la flotte jusqu’aux côtes de l’Afrique.",
    whyHere:
      "Sur la côte est-africaine, la mousson du nord-est portait les navires vers le sud depuis l’Arabie et l’Inde, et celle du sud-ouest les ramenait. Malindi et les autres ports swahilis échangeaient ivoire et animaux exotiques contre les étoffes et la porcelaine d’Asie.",
  },
  "zhenghe-changle": {
    title: "L’attente de la mousson à Changle",
    place: "Changle, côte du Fujian",
    summary:
      "Avant la septième et dernière expédition, Zheng He fit dresser à Changle une stèle relatant les sept voyages et rendant grâce à la déesse de la mer Tianfei. La même année, il avait fait graver une inscription semblable à Liujiagang, près de l’embouchure du Yangzi.",
    whyHere:
      "Changle se trouve à l’embouchure de la Min, mouillage abrité de la côte du Fujian. Les flottes y attendaient la mousson d’hiver du nord-est avant de faire voile vers le sud.",
  },
  "zhenghe-calicut": {
    title: "La mort au cours du dernier voyage",
    place: "Calicut, côte de Malabar",
    summary:
      "On situe généralement la mort de Zheng He en 1433 à Calicut, principal port indien de la flotte, bien que le lieu et les circonstances restent incertains et qu’il ait peut-être été immergé en mer. La flotte regagna Nankin cet été-là, et les expéditions ne reprirent jamais.",
    whyHere:
      "Calicut, sur la côte de Malabar, était le principal marché au poivre de l’Inde, et ses souverains accueillaient volontiers les marchands étrangers. Au point de rencontre des moussons et du commerce de l’Arabie et de l’Asie du Sud-Est, elle était le point d’ancrage de chaque expédition.",
  },
};
