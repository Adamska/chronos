import type { FigureTranslation } from "@/i18n/contentTypes";

export const figures: Readonly<Record<string, FigureTranslation>> = {
  "ethio-fig-ezana": {
    role: "Roi d’Aksoum qui adopta le christianisme",
    places: [
      { place: "Aksoum", note: "Devenu roi enfant, dit la tradition, tandis que sa mère gouverne en son nom." },
      { place: "Pays bedja, au nord d’Aksoum", note: "Soumet les Bedjas et en installe plusieurs milliers dans une autre province, disent ses inscriptions." },
      { place: "Cour royale, Aksoum", note: "Remplace par la croix, sur ses monnaies, les signes des anciens dieux." },
      { place: "Près de Méroé, vallée du Nil", note: "Mène une campagne contre les Noba et les Kasou, jusqu’au Nil." },
    ],
  },
  "ethio-fig-lalibela": {
    role: "Roi zagoué des églises taillées dans le roc",
    places: [
      { place: "Roha, Lasta", note: "Né dans la ville qui porte aujourd’hui son nom\u00a0; des abeilles auraient couvert son berceau." },
      { place: "Roha", note: "Monte sur le trône vers cette date, avec son épouse Meskel Kibra." },
      { place: "Le Caire", note: "Envoie des ambassadeurs et des présents au patriarche copte d’Égypte, qui lui a envoyé un évêque." },
      { place: "Lalibela", note: "Meurt et devient un saint\u00a0; une église dans le roc abriterait sa tombe." },
    ],
  },
  "ethio-fig-fasilides": {
    name: "Fasilidas",
    role: "Empereur qui fit de Gondar sa capitale",
    places: [
      { place: "Choa", note: "Fils du futur empereur Sousneyos, il naît avant que son père ne conquière le trône." },
      { place: "Lac Tana", note: "Succède à son père, qui renonce au trône après les guerres liées au catholicisme." },
      { place: "Gondar", note: "Bâtit son château sur une crête qui devient une capitale." },
      { place: "Gondar", note: "Meurt après trente-cinq ans de règne." },
    ],
  },
  "ethio-fig-menelik": {
    name: "Ménélik II",
    role: "Empereur qui vainquit l’Italie à Adoua",
    places: [
      { place: "Région d’Ankober, Choa", note: "Naît prince du Choa." },
      { place: "Maqdala", note: "S’évade de la forteresse où Téwodros le retenait depuis dix ans." },
      { place: "Addis-Abeba", note: "S’installe avec Taytu près de sources chaudes\u00a0; elle nomme l’endroit Nouvelle Fleur." },
      { place: "Wouchalé", note: "Signe le traité à double sens qui mène à la guerre avec l’Italie." },
      { place: "Adoua", note: "Anéantit l’armée italienne en une matinée." },
      { place: "Addis-Abeba", note: "Meurt après des années de maladie. Ses armées ont doublé l’empire, souvent par de brutales conquêtes au sud." },
    ],
  },
  "ethio-fig-taytu": {
    role: "Impératrice, stratège et fondatrice d’Addis-Abeba",
    places: [
      { place: "Ankober", note: "Épouse Ménélik, alors roi du Choa, et devient sa plus proche conseillère." },
      { place: "Addis-Abeba", note: "Choisit le site de la capitale et lui donne son nom." },
      { place: "Mekelé", note: "Fait couper la source d’un fort italien, dont la garnison doit se rendre." },
      { place: "Adoua", note: "Commande plusieurs milliers de soldats et organise l’eau et les soins aux blessés." },
      { place: "Entoto, au-dessus d’Addis-Abeba", note: "Meurt huit ans après avoir été écartée du pouvoir." },
    ],
  },
  "ethio-fig-haile": {
    name: "Hailé Sélassié",
    role: "Dernier empereur, exilé en 1936, rétabli en 1941",
    places: [
      { place: "Ejersa Goro, près de Harar", note: "Naît Tafari Makonnen, fils d’un des chefs d’Adoua." },
      { place: "Addis-Abeba", note: "Couronné empereur devant des invités venus du monde entier." },
      { place: "Maychew", note: "Tient lui-même une mitrailleuse dans la dernière bataille du Nord." },
      { place: "Genève", note: "Demande à la Société des Nations quelle réponse rapporter à son peuple." },
      { place: "Bath, Angleterre", note: "Passe les années d’exil dans une maison froide de Bath, à court d’argent." },
      { place: "Addis-Abeba", note: "Revient dans sa capitale cinq ans jour pour jour après sa chute." },
      { place: "Addis-Abeba", note: "Renversé par des militaires après une famine cachée par son gouvernement\u00a0; il est tué l’année suivante." },
    ],
  },
};
