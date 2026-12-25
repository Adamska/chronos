import type { EventTranslation } from "@/i18n/contentTypes";

export const events: Readonly<Record<string, EventTranslation>> = {
  "korea-silla": {
    title: "Silla et les Trois Royaumes",
    place: "Gyeongju, sud-est de la Corée",
    summary: "La tradition date la fondation de Silla de 57 av. J.-C., bientôt suivie par Goguryeo au nord et Baekje au sud-ouest. L’archéologie montre des bourgs fortifiés devenant des royaumes plus lentement, entre le Ier et le IVe siècle.",
    context: "Ces dates viennent d’une histoire compilée en 1145. Goguryeo devint le plus vaste État, jusque loin en Mandchourie\u00a0: une stèle de plus de six mètres, dressée en 414, énumère les conquêtes de son roi Gwanggaeto. Baekje commerçait avec la Chine du Sud et le Japon. Une ligue de petits États du fer, Gaya, séparait Baekje de Silla.",
    whyHere: "Gyeongju occupe un bassin entouré de collines, avec des rizières, du fer à proximité et une route courte vers la mer. Les monts Sobaek isolaient Silla du reste de la péninsule\u00a0: les modes chinoises y arrivaient tard, et les envahisseurs difficilement.",
  },
  "korea-salsu": {
    title: "Le piège de la rivière Salsu",
    place: "Fleuve Chongchon, Corée du Nord",
    summary: "En 612, l’empereur Yang des Sui envoya une immense armée contre Goguryeo. Un corps de quelque 300\u00a0000 hommes, selon les histoires chinoises, poussa vers Pyongyang sans ravitaillement. Le général Eulji Mundeok l’attaqua pendant qu’il franchissait la Salsu\u00a0; les mêmes histoires disent que 2\u00a0700 revinrent.",
    context: "Les chiffres sont sûrement gonflés, mais le désastre fut réel. Les échecs répétés en Corée contribuèrent à la chute de la dynastie Sui en 618. Les Tang qui lui succédèrent échouèrent aussi, en 645, devant les murs d’Ansi.",
    whyHere: "Entre le Yalu et Pyongyang, des fleuves coulent vers l’ouest et coupent l’un après l’autre la route des invasions. Une armée affamée en retraite devait franchir chacun d’eux avec l’ennemi dans le dos.",
  },
  "korea-unification": {
    title: "Silla survit à son allié",
    place: "Pyongyang, capitale de Goguryeo",
    summary: "Alliée à la Chine des Tang, Silla abattit Baekje en 660 et Goguryeo en 668. Puis les Tang voulurent garder toute la péninsule. Silla combattit son ancien allié pendant six ans et tenait en 676 tout ce qui se trouve au sud du Taedong.",
    context: "Les vaincus payèrent cher\u00a0: les sources Tang parlent d’environ 200\u00a0000 habitants de Goguryeo déportés en Chine, et bien des familles de Baekje s’enfuirent au Japon. Au nord, des survivants de Goguryeo participèrent à la fondation d’un autre État, Balhae, en 698. Certains historiens préfèrent donc parler de deux États, au nord et au sud, plutôt que d’unification.",
    whyHere: "Pyongyang garde le passage du Taedong sur la seule route large venant de Mandchourie. Plus au sud, les plaines se resserrent et les montagnes commencent\u00a0; Silla pouvait y arrêter une armée ravitaillée à travers la mer Jaune.",
    schematic: {
      steps: ["Silla cherche un allié", "Baekje tombe sous une double attaque", "Goguryeo tombe en 668", "Les garnisons Tang restent", "Silla les chasse"],
    },
  },
  "korea-goryeo": {
    title: "Wang Geon fonde Goryeo",
    place: "Gaegyeong, aujourd’hui Kaesong",
    summary: "En 918, le général Wang Geon renversa son roi et fonda Goryeo, avec Gaegyeong pour capitale. Le dernier souverain de Silla se soumit en 935 et, en 936, la péninsule était de nouveau sous un seul gouvernement. Le nom de Corée vient de Goryeo.",
    context: "Silla s’était morcelé entre chefs de guerre. Wang Geon en gagna beaucoup par des mariages\u00a0: la tradition lui prête vingt-neuf épouses. Il accueillit des réfugiés de Balhae, détruit par les Khitans en 926, et revendiqua l’héritage de Goguryeo en reprenant son nom.",
    whyHere: "La famille de Wang Geon comptait des marchands et des marins de l’estuaire du Yesong. Gaegyeong, dans un cercle de collines tout près des eaux de marée, se trouvait entre le Nord et le Sud, et son port de Byeokrando accueillit plus tard des navires Song, japonais et même arabes.",
  },
  "korea-celadon": {
    title: "Les fours du bleu martin-pêcheur",
    place: "Gangjin, côte sud",
    summary: "En 1123, un envoyé chinois, Xu Jing, nota que la céramique verte de Goryeo était admirée pour sa couleur de martin-pêcheur. Les potiers de Gangjin et de Buan allaient bientôt maîtriser une technique à eux\u00a0: des grues et des nuages incrustés d’argile blanche et noire sous la couverte.",
    context: "Le savoir-faire venait des fours de Yue, en Chine du Sud. À Goryeo, il servait le thé, le rituel bouddhique et la table des aristocrates. Les potiers étaient de rang modeste et presque tous anonymes. Au XIVe siècle, les raids de pirates vidèrent la côte, et les grands fours s’éteignirent.",
    whyHere: "Gangjin avait de l’argile fine, des pins pour le combustible et une baie abritée. Ses pièces gagnaient la capitale par la mer, avec les barges de l’impôt\u00a0; plusieurs épaves retrouvées au large de la côte ouest contenaient encore des milliers de bols emballés dans de la paille.",
    schematic: {
      westLabel: "Chine des Song",
      eastLabel: "Goryeo",
      eastbound: ["thé", "livres", "soie"],
      westbound: ["céladon", "ginseng", "papier"],
    },
  },
  "korea-tripitaka": {
    title: "Quatre-vingt mille planches contre les Mongols",
    place: "Île de Ganghwa",
    summary: "Entre 1236 et 1251, la cour de Goryeo, réfugiée sur l’île de Ganghwa, fit graver l’ensemble du canon bouddhique sur plus de 81\u00a0000 planches de bois. Une première série avait brûlé lors du raid mongol de 1232.",
    context: "Graver était une prière pour obtenir protection. Le moine Sugi compara plusieurs éditions, et son texte est si soigné que les éditions modernes s’appuient sur lui. Sur le continent, les villages payaient la résistance\u00a0: la chronique de Goryeo compte plus de 200\u00a0000 personnes emmenées pour la seule année 1254. La paix vint en 1259, aux conditions des Mongols.",
    whyHere: "Ganghwa est séparée du continent par un détroit étroit aux marées violentes, bordé de vasières, qui arrêta la cavalerie des steppes pendant des décennies. Les planches furent ensuite transportées au monastère de montagne de Haeinsa, où l’air les garde encore au sec.",
  },
  "korea-jikji": {
    title: "Un livre imprimé en caractères de métal",
    place: "Temple Heungdeok, Cheongju",
    summary: "En juillet 1377, des moines d’un temple près de Cheongju imprimèrent le Jikji, un recueil d’enseignements de maîtres zen, avec des caractères mobiles en métal. C’est le plus ancien livre conservé que l’on sache imprimé ainsi, 78 ans avant la Bible de Gutenberg.",
    context: "Des textes mentionnent des caractères métalliques à Goryeo dès les années 1230. L’auteur, le moine Baegun, était mort, et une nonne nommée Myodeok aida à payer l’édition. Seul le second volume subsiste. Un diplomate français l’acheta à Séoul, et il est aujourd’hui à la Bibliothèque nationale de France\u00a0; la Corée en demande le retour.",
    whyHere: "La Corée lisait beaucoup de livres différents en peu d’exemplaires, pour une mince élite de moines et de fonctionnaires. Des caractères réutilisables convenaient mieux que de graver une nouvelle forêt de planches pour chaque titre, et les temples savaient déjà couler des cloches de bronze.",
  },
  "korea-hangul": {
    title: "Sejong donne des lettres au peuple",
    place: "Palais Gyeongbok, Séoul",
    summary: "En 1446, le roi Sejong publia Les Sons corrects pour l’instruction du peuple\u00a0: vingt-huit lettres conçues pour la langue coréenne. La forme des consonnes de base dessine la position de la langue, des lèvres et de la gorge.",
    context: "Les Coréens écrivaient jusque-là en caractères chinois, longs à apprendre. Le lettré Choe Manri protesta en 1444 que seuls les barbares avaient leur propre écriture. Pendant des siècles, l’élite méprisa les nouvelles lettres, tandis que les femmes, les moines et les romanciers s’en servaient. Appelées aujourd’hui hangeul, elles sont l’écriture des deux Corées.",
    whyHere: "La dynastie Joseon, fondée en 1392, avait choisi Hanyang, l’actuelle Séoul, au centre de la péninsule, sur le fleuve Han. Dans son palais, Sejong entretenait une académie de lettrés, une bibliothèque et des ateliers d’horloges et de pluviomètres.",
  },
  "korea-hansan": {
    title: "L’aile de grue à Hansan",
    place: "Île de Hansan, côte sud",
    summary: "En mai 1592, l’armée de Toyotomi Hideyoshi débarqua à Busan\u00a0; elle prit Séoul en trois semaines. En août, l’amiral Yi Sun-sin attira hors d’un détroit une flotte japonaise de 73 navires, l’enferma dans un demi-cercle et en détruisit ou captura environ 59.",
    context: "Hideyoshi voulait une route vers Pékin. Les lourds navires de Yi portaient des canons et pivotaient sur place\u00a0; quelques-uns étaient couverts d’un toit, les fameux bateaux-tortues. À terre, des volontaires, les armées justes, coupaient les routes de l’envahisseur, et une armée Ming vint en renfort. La guerre ruina le pays, et des dizaines de milliers de captifs furent emmenés au Japon.",
    whyHere: "Les troupes de Hideyoshi au nord dépendaient de vivres qui devaient contourner la côte sud-ouest. Cette côte est un labyrinthe d’îles, de goulets et de courants de marée que les capitaines de Yi connaissaient par cœur\u00a0; en la tenant, il affama l’armée de Pyongyang.",
    schematic: {
      steps: ["Hideyoshi unifie le Japon", "Il exige un passage vers la Chine", "Séoul tombe en trois semaines", "Yi coupe la route de mer", "L’invasion s’enlise"],
    },
  },
};
