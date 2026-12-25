import type { TradeRoute } from "@/types/world";

export const routes4: readonly TradeRoute[] = [
  {
    id: "route-inca-road",
    name: "Inca royal road",
    medium: "land",
    startYear: 1450,
    endYear: 1532,
    path: [
      [-78.5, -0.2], [-78.65, -1.67], [-79, -2.9], [-79.2, -4], [-78.5, -7.16], [-77.8, -9.55], [-76.65, -9.88],
      [-75.22, -12.07], [-74.22, -13.16], [-71.97, -13.52], [-70.02, -15.84], [-68.7, -16.65], [-67.1, -17.97],
      [-65.4, -22.1], [-65.4, -24.8],
    ],
    goods: ["textiles", "maize", "coca", "freeze-dried potatoes"],
    summary:
      "Runners, soldiers and llama caravans used the state roads between Quito, Cusco and the south, supplied from roadside storehouses. Most loads were goods owed to the state and not private trade.",
  },
  {
    id: "route-kula",
    name: "Kula ring",
    medium: "sea",
    startYear: 1500,
    endYear: 2025,
    path: [
      [151.2, -8.7], [151.9, -8.95], [152.6, -9.25], [152.95, -9.9], [152.85, -10.55], [152, -10.75], [151.3, -10.65],
      [151.4, -10.05], [151.3, -9.75], [151.05, -9.5], [150.75, -9.2], [151.2, -8.7],
    ],
    goods: ["shell necklaces", "shell armbands", "pottery", "yams"],
    summary:
      "Around the Trobriand Islands, partners pass shell necklaces clockwise and armbands anticlockwise. These gifts tie islands together for generations, and ordinary barter goes on alongside. The age of the ring is debated.",
  },
  {
    id: "route-baltic-grain",
    name: "Baltic grain route",
    medium: "sea",
    startYear: 1500,
    endYear: 1800,
    path: [
      [18.8, 54.5], [18.4, 55], [16, 55.4], [14.6, 55.4], [14.2, 55.2], [12.75, 55.2], [12.68, 55.95], [12.5, 56.15],
      [11.9, 56.6], [10.9, 57.9], [8.5, 57.75], [6.8, 56.6], [5.2, 54.3], [4.65, 53.1],
    ],
    goods: ["rye", "wheat", "timber", "herring"],
    summary:
      "Rye grown by Polish serfs floated down the Vistula to Gdańsk, then sailed through the Danish Sound to Amsterdam. The Dutch called this traffic the mother of all trades.",
  },
  {
    id: "route-atlantic-cod",
    name: "Atlantic cod route",
    medium: "sea",
    startYear: 1504,
    endYear: 1992,
    path: [
      [-2.1, 48.75], [-3.05, 49], [-5.3, 48.95], [-15, 48.8], [-30, 48], [-45, 46.6], [-52.4, 47.5], [-46, 44],
      [-30, 41.5], [-15, 39.3], [-9.8, 38.6],
    ],
    goods: ["salt cod", "salt", "wine", "olive oil"],
    summary:
      "Breton, Basque, Portuguese and English crews fished the Newfoundland banks from the early 1500s and sold salted cod in Catholic Europe. In 1992 Canada closed its main cod fishery, because the stock had collapsed.",
  },
  {
    id: "route-siberian-furs",
    name: "Siberian fur route",
    medium: "river",
    startYear: 1600,
    endYear: 1800,
    path: [
      [60.8, 58.86], [65.5, 57.15], [68.25, 58.2], [69, 61], [73.4, 61.25], [81.5, 59], [85.2, 58.3], [92.17, 58.45],
      [101, 58.1], [104, 57], [105.76, 56.78], [112.5, 59.5], [120.4, 60.4], [129.7, 62.03], [134.5, 60.9],
      [143.2, 59.4],
    ],
    goods: ["sable furs", "salt", "grain", "ironware"],
    summary:
      "Cossacks and traders crossed Siberia by river and portage, from fort to fort, in search of sable. Indigenous peoples had to pay a tax in furs, the yasak, often enforced by taking hostages.",
  },
  {
    id: "route-makassar-cloves",
    name: "Makassar clove trade",
    medium: "sea",
    startYear: 1605,
    endYear: 1667,
    path: [
      [128.1, -3.8], [126.3, -4.2], [124, -5.2], [122.9, -6], [120.5, -5.78], [119.6, -5.78], [119.22, -5.4],
      [119.3, -5.2], [117, -5.3], [113, -4.6], [108.8, -3.9], [107.4, -3.35], [106.9, -2.3], [105.2, 0.9],
      [104.72, 1.3], [104.35, 1.27], [103.4, 1.15], [102.2, 2.1],
    ],
    goods: ["cloves", "nutmeg", "rice", "cloth"],
    summary:
      "While the Dutch East India Company tried to keep all cloves for itself, Makassar stayed open to Malay, Portuguese, English and Danish buyers. The Dutch and their Bugis allies ended this by 1669.",
  },
  {
    id: "route-chesapeake-tobacco",
    name: "Chesapeake tobacco route",
    medium: "sea",
    startYear: 1617,
    endYear: 1775,
    path: [
      [-76.2, 37], [-74.5, 37], [-66, 39.5], [-52, 44], [-38, 49.5], [-22, 54], [-10, 55.8], [-6.6, 55.45],
      [-5.5, 55.12], [-4.98, 55.35], [-4.95, 55.75],
    ],
    goods: ["tobacco", "cloth", "tools", "furniture"],
    summary:
      "Virginia and Maryland sold tobacco to London, Bristol and Glasgow. Indentured servants grew it at first, then mostly enslaved Africans. By the early 1770s exports reached about 45,000 tonnes a year.",
  },
  {
    id: "route-tea-horse-yunnan",
    name: "Tea Horse Road (Yunnan)",
    medium: "land",
    startYear: 1661,
    endYear: 1950,
    path: [
      [101.45, 21.95], [101, 23.05], [100.1, 23.9], [100.16, 25.69], [99.9, 26.55], [100.23, 26.87], [99.7, 27.83],
      [98.9, 28.48], [98.6, 29.68], [97.18, 31.14], [95.77, 29.86], [94.36, 29.65], [91.13, 29.65],
    ],
    goods: ["tea", "horses", "salt", "brown sugar"],
    summary:
      "Mule trains carried pressed tea from the hills of southern Yunnan through Dali and Lijiang, across the gorges of the Mekong and Salween, to Lhasa. They returned with horses, wool and herbs.",
  },
  {
    id: "route-forty-days-road",
    name: "Forty Days Road",
    medium: "land",
    startYear: 1700,
    endYear: 1880,
    path: [
      [24.3, 13.8], [24.9, 15], [25.6, 16.4], [26.6, 18.2], [28, 19.9], [29.3, 21.37], [29.8, 22.6], [30.3, 24],
      [30.55, 25.44], [30.9, 26.4], [31.18, 27.18],
    ],
    goods: ["enslaved people", "ivory", "gum arabic", "camels", "cloth"],
    summary:
      "Named after the length of the march, this desert road linked Darfur to Asyut in Egypt by a few wells and oases. Its caravans brought camels, ivory, gum and thousands of enslaved people.",
  },
  {
    id: "route-caribbean-sugar",
    name: "Saint-Domingue sugar route",
    medium: "sea",
    startYear: 1700,
    endYear: 1791,
    path: [
      [-72.2, 19.9], [-72.6, 21.3], [-70.5, 24.5], [-62, 31], [-48, 37.5], [-32, 41.5], [-18, 45], [-8, 46.6],
      [-2.6, 47.1],
    ],
    goods: ["sugar", "coffee", "indigo", "cotton"],
    summary:
      "Saint-Domingue, now Haiti, was the leading sugar colony of the 1700s. Around 1789 nearly 500,000 enslaved people worked there under extreme violence. Their uprising in 1791 led to abolition and to independence.",
  },
  {
    id: "route-macassan-trepang",
    name: "Makassar trepang voyages",
    medium: "sea",
    startYear: 1720,
    endYear: 1907,
    path: [
      [119.33, -5.15], [119.22, -5.5], [119.6, -5.85], [120.5, -6.4], [121.5, -6.7], [124, -7.5], [125.6, -8.05],
      [126.4, -8.1], [128.2, -8.6], [130.5, -10], [132.4, -10.9], [133.6, -11.6], [135.2, -11.85], [136.9, -11.9],
    ],
    goods: ["trepang", "turtle shell", "cloth", "iron tools", "rice"],
    summary:
      "Each year crews from Makassar gathered trepang, or sea cucumber, in northern Australia for buyers in China, and bartered with the Yolngu. The voyages ended in 1907; their beginning is debated.",
  },
];
