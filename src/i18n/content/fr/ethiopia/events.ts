import type { EventTranslation } from "@/i18n/contentTypes";

export const events: Readonly<Record<string, EventTranslation>> = {
  "ethio-aksum-rise": {
    title: "Une capitale prend forme à Aksoum",
    place: "Aksoum, plateau du Tigré",
    summary: "Vers le dernier siècle avant notre ère, une ville grandit à Aksoum, sur le plateau du nord. En deux siècles, ses rois dominent les hautes terres jusqu’à la côte de la mer Rouge.",
    context: "La région possède déjà des temples, des inscriptions et des champs irrigués, comme à Yeha, dont les habitants partagent une écriture et des dieux avec l’Arabie du Sud. Zoscalès, cité au Ier siècle par le guide d’un marchand grec, passe souvent pour un des premiers rois d’Aksoum, mais on en débat.",
    whyHere: "À quelque 2\u00a0100 mètres, le plateau a un air doux, des sols fertiles et des pluies d’été. Aksoum se trouve là où les pistes de la vallée du Nil et du pays de l’ivoire rejoignent la descente vers la mer.",
  },
  "ethio-adulis": {
    title: "L’ivoire au port d’Adoulis",
    place: "Adoulis, côte de la mer Rouge",
    summary: "Au Ier siècle, des navires de l’Égypte romaine font escale à Adoulis, sur la côte de l’actuelle Érythrée. Ils y chargent de l’ivoire, de l’écaille et de la corne de rhinocéros, et débarquent tissus, verre, laiton et vin.",
    context: "La navigation de mousson relie depuis quelques générations l’Égypte à l’Inde, et Adoulis se trouve sur le chemin. Un guide rédigé par un marchand de langue grecque dépeint son souverain comme âpre en affaires et capable de lire le grec.",
    whyHere: "La ville se trouve au fond d’un golfe profond, abrité par des îles. Derrière elle, un sentier raide grimpe de plus de 2\u00a0000 mètres vers la fraîcheur du plateau, à quelque huit jours de marche d’Aksoum selon le guide du marchand.",
    schematic: {
      westLabel: "Aksoum et l’intérieur",
      eastLabel: "Égypte romaine, Arabie et Inde",
      eastbound: ["ivoire", "écaille de tortue", "corne de rhinocéros", "captifs"],
      westbound: ["tissus", "verre", "vin", "fer et laiton"],
    },
  },
  "ethio-coins": {
    title: "Endubis frappe l’or",
    place: "Atelier royal, Aksoum",
    summary: "Vers 270, le roi Endubis émet des monnaies d’or et d’argent à son portrait, entre deux épis de céréale. Très peu d’États frappent alors l’or\u00a0: Rome, les Kouchans et Aksoum sont du nombre.",
    context: "Les pièces suivent le poids romain et portent du grec sur l’or, pour les marchands étrangers. Les rois suivants inscriront le guèze, la langue du pays, sur l’argent et le bronze. Un prophète de Perse, Mani, vient de compter Aksoum parmi les quatre grands royaumes du monde.",
    whyHere: "Aksoum est placée entre deux mondes marchands. L’or vient de régions situées à l’ouest et au sud, et l’on a retrouvé ses pièces jusque dans le sud de l’Inde et au Yémen.",
  },
  "ethio-stelae": {
    title: "Les stèles géantes se dressent",
    place: "Champ des stèles, Aksoum",
    summary: "Au début du IVe siècle, des tailleurs de pierre dressent sur des tombes royales des stèles géantes, sculptées comme des immeubles à étages, avec de fausses portes et de fausses fenêtres. L’une, haute de 24 mètres, pèse environ 160 tonnes\u00a0; une autre, longue de 33 mètres et de plus de 500 tonnes, gît brisée.",
    context: "La plus grande est sans doute tombée pendant qu’on la dressait. Les rois chrétiens abandonnent bientôt ce genre de monument. Des soldats italiens emportent en 1937 la stèle de 24 mètres\u00a0; elle reste à Rome jusqu’en 2005 et se dresse de nouveau à Aksoum en 2008.",
    whyHere: "La pierre grise et dure vient de carrières situées à quatre kilomètres environ à l’ouest de la ville. Il faut la traîner sur terrain plat jusqu’au pied d’une colline où s’alignent déjà des tombes plus anciennes.",
  },
  "ethio-ezana": {
    title: "Le roi Ezana devient chrétien",
    place: "Cour royale, Aksoum",
    summary: "Entre 330 et 350 environ, le roi Ezana adopte le christianisme. Sur ses monnaies, la croix remplace le croissant et le disque des anciens dieux, et ses dernières inscriptions remercient le Seigneur du ciel.",
    context: "L’auteur romain Rufin raconte que Frumence, un jeune chrétien de Tyr capturé sur la côte de la mer Rouge, devint précepteur à la cour. Il partit plus tard pour Alexandrie, où l’évêque Athanase fit de lui le premier évêque d’Aksoum. Pendant seize siècles, le chef de l’Église éthiopienne sera envoyé d’Égypte.",
    whyHere: "Le commerce de la mer Rouge avait déjà amené des marchands chrétiens dans le royaume. Alexandrie, que l’on gagne par la mer et le Nil, est à la fois un partenaire commercial et un des grands centres de la nouvelle religion.",
  },
  "ethio-kaleb": {
    title: "L’armée de Kaleb débarque au Yémen",
    place: "Zafar, royaume de Himyar",
    summary: "Vers 525, le roi Kaleb d’Aksoum traverse la mer Rouge avec une flotte et renverse Yusuf, le roi juif de Himyar, qui a fait tuer des chrétiens à Najran. Pendant un demi-siècle environ, le Yémen a des maîtres d’origine ou d’obédience aksoumite.",
    context: "Byzance a encouragé l’attaque et fourni des navires, car Himyar tenait les routes de l’encens et penchait vers la Perse. Un officier de Kaleb, Abraha, s’empare bientôt du pouvoir au Yémen pour son compte. La Perse chasse ses héritiers dans les années 570.",
    whyHere: "Au sud, la mer Rouge se resserre jusqu’à une trentaine de kilomètres. Depuis le port d’Adoulis, les navires peuvent aller d’île en île jusqu’à la rive yéménite, mais il faut encore gagner à pied la capitale montagnarde de Himyar.",
    schematic: { steps: ["Des chrétiens tués à Najran", "Byzance cherche un allié", "La flotte de Kaleb traverse", "Le Yémen passe sous Aksoum", "La Perse chasse ses maîtres"] },
  },
  "ethio-refuge": {
    title: "Un refuge pour les premiers musulmans",
    place: "Cour du roi d’Aksoum",
    summary: "Vers 615, avant le départ pour Médine, des disciples de Mahomet persécutés à La Mecque traversent la mer Rouge par petits groupes. Selon la tradition musulmane, le roi chrétien d’Aksoum les écoute et refuse de les livrer aux envoyés de La Mecque.",
    context: "Les récits ont été mis par écrit plus d’un siècle après. Ils nomment des hommes et des femmes, dont Uthman, futur calife, et Umm Salama, plus tard épouse du Prophète. Certains réfugiés restent plus de dix ans.",
    whyHere: "La traversée depuis la rive arabe ne demande que quelques jours, sur une route que les marchands mecquois empruntent déjà. Le royaume est assez proche pour qu’on l’atteigne et assez fort pour résister aux exigences de la ville.",
  },
  "ethio-lalibela": {
    title: "Des églises creusées vers le bas",
    place: "Lalibela, monts du Lasta",
    summary: "Vers 1200, sous le règne de Lalibela, onze églises sont taillées dans la roche vive de la capitale zagoué. La plus célèbre, Saint-Georges, est un bloc en forme de croix, isolé au fond d’une fosse d’une douzaine de mètres.",
    context: "Après le déclin d’Aksoum, le pouvoir est passé plus au sud, aux rois zagoués, issus d’une région de langue agaw. Les archéologues pensent que certains édifices ont d’abord été des salles ou des défenses, avant l’époque de Lalibela. Les églises servent toujours, et des dizaines de milliers de pèlerins y viennent à Noël.",
    whyHere: "La roche volcanique rouge et tendre du Lasta se taille au ciseau de fer et durcit à l’air. Ses pentes reculées, à plus de 2\u00a0400 mètres, sont loin de la côte que l’ancien royaume a perdue.",
  },
  "ethio-yekuno": {
    title: "Un roi se réclame de Salomon",
    place: "Lac Hayq, Amhara",
    summary: "En 1270, Yekouno Amlak, un seigneur de la région du lac Hayq, renverse le dernier roi zagoué. Ses descendants occuperont le trône, avec des interruptions, jusqu’en 1974.",
    context: "La nouvelle dynastie se dit issue d’Aksoum et, au-delà, de Salomon et de la reine de Saba. Le Kebra Nagast, ou Gloire des rois, mis en guèze au début du XIVe siècle, en fait le récit\u00a0: Ménélik, le fils de la reine, aurait rapporté de Jérusalem l’arche d’alliance.",
    whyHere: "Hayq, monastère insulaire où se forment beaucoup de moines du royaume, borde la route qui va du Lasta au Choa. Qui tient ces hautes terres contrôle les caravanes descendant vers les ports du golfe d’Aden.",
  },
};
