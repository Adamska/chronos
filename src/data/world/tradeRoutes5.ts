import type { TradeRoute } from "@/types/world";

export const routes5: readonly TradeRoute[] = [
  {
    id: "route-whale-oil",
    name: "Whale oil route",
    medium: "sea",
    startYear: 1791,
    endYear: 1870,
    path: [
      [-70, 41.1], [-30, 37], [-26, 15], [-29, 0], [-34, -15], [-45, -35], [-54.5, -44.5], [-62, -52.3], [-65, -56],
      [-67, -56.8], [-76, -55], [-79, -40], [-82, -18], [-92, -1.5], [-120, 3], [-142, 13.9], [-155.75, 20.43],
      [-156.5, 20.4], [-156.76, 20.82],
    ],
    goods: ["whale oil", "spermaceti", "whalebone"],
    summary:
      "Ships from Nantucket and New Bedford rounded Cape Horn to hunt sperm whales in the Pacific, sometimes for four years. The oil lit lamps and greased machines until petroleum replaced it after 1859.",
  },
  {
    id: "route-cotton-liverpool",
    name: "Cotton route to Liverpool",
    medium: "sea",
    startYear: 1803,
    endYear: 1861,
    path: [
      [-89.3, 28.9], [-86, 26.5], [-83, 24.3], [-80.3, 24.4], [-79.6, 27], [-78.5, 31], [-70, 36], [-50, 43.5],
      [-30, 49], [-12, 51.1], [-6.2, 51.8], [-5.3, 53.5], [-3.6, 53.5],
    ],
    goods: ["raw cotton", "cotton cloth", "iron goods"],
    summary:
      "Cotton picked by enslaved people in the American South was shipped from New Orleans to Liverpool for the mills of Lancashire. In 1860 the United States supplied about four fifths of Britain's raw cotton.",
  },
  {
    id: "route-black-sea-wheat",
    name: "Odesa wheat route",
    medium: "sea",
    startYear: 1819,
    endYear: 1914,
    path: [
      [30.8, 46.4], [30.5, 44.5], [29.15, 41.3], [29.05, 41.12], [28.95, 40.95], [27.7, 40.75], [26.8, 40.47],
      [26.35, 40.13], [26.05, 40], [25.6, 39.4], [25.1, 37.85], [24.75, 37.4], [23, 36.1], [15.55, 37.8],
      [15.57, 38.38], [9.45, 41.3], [9.1, 41.3], [8.65, 41.5], [8.1, 42.1], [5.3, 43.2],
    ],
    goods: ["wheat", "wine", "olive oil"],
    summary:
      "A free port from 1819, Odesa shipped wheat from the Ukrainian steppe through the Bosporus to Marseille, Livorno and later Britain. Serfs grew much of it until 1861. War closed the straits in 1914.",
  },
  {
    id: "route-east-african-caravans",
    name: "East African caravan road",
    medium: "land",
    startYear: 1830,
    endYear: 1890,
    path: [
      [38.9, -6.44], [37.66, -6.82], [36.98, -6.83], [36.4, -6.35], [35.75, -6.17], [34.9, -5.75], [33.9, -5.3],
      [32.8, -5.02], [31.4, -5.1], [30.4, -5.1], [29.68, -4.91],
    ],
    goods: ["ivory", "enslaved people", "cotton cloth", "beads", "guns"],
    summary:
      "Porters, often Nyamwezi, carried ivory from Tabora and Lake Tanganyika to Bagamoyo, facing Zanzibar. Captives walked the same road. The Zanzibar slave market closed in 1873, but trade went on for years.",
  },
  {
    id: "route-ice-trade",
    name: "Ice route from Boston to Calcutta",
    medium: "sea",
    startYear: 1833,
    endYear: 1882,
    path: [
      [-70.8, 42.35], [-60, 38], [-38, 22], [-28, 5], [-30, -12], [-22, -33], [5, -39], [30, -39], [60, -32],
      [80, -12], [86, 5], [88.2, 20.5], [88.15, 21.6],
    ],
    goods: ["ice", "apples", "jute", "hides"],
    summary:
      "Ice cut from ponds in Massachusetts and packed in sawdust crossed two oceans. In 1833 the Tuscany landed about 100 tonnes in Calcutta after four months at sea. Ice factories ended the trade about 1880.",
  },
  {
    id: "route-guano",
    name: "Guano route",
    medium: "sea",
    startYear: 1840,
    endYear: 1879,
    path: [
      [-76.5, -13.65], [-80, -25], [-81, -42], [-77, -55], [-66.5, -56.8], [-55, -50], [-34, -28], [-30, -5],
      [-28, 15], [-25, 35], [-12, 48.5], [-7, 51.3], [-5.8, 52.3], [-5.3, 53.45], [-3.6, 53.5],
    ],
    goods: ["guano", "manufactured goods"],
    summary:
      "Seabird droppings from Peru's Chincha Islands fertilised the fields of Europe and the United States. Convicts, enslaved people and Chinese contract labourers dug them out in deadly conditions.",
  },
  {
    id: "route-tea-clippers",
    name: "Tea clipper route",
    medium: "sea",
    startYear: 1849,
    endYear: 1872,
    path: [
      [119.85, 26], [119.95, 25.4], [118.8, 23.2], [113.5, 16], [110.3, 9], [107.7, 4.2], [107.4, 2.3], [107, -3.5],
      [105.8, -5.9], [104.5, -7], [80, -18], [50, -29], [30, -34.5], [18, -35.3], [-20, 5], [-28, 30], [-12, 47.5],
      [-5, 49.4], [0.5, 50.5], [1.6, 51.2],
    ],
    goods: ["tea", "silk", "opium", "cotton goods"],
    summary:
      "Fast sailing ships raced the new tea from Fuzhou to London. In 1866 Taeping and Ariel arrived on the same tide after 99 days. The Suez Canal, opened in 1869, gave the trade to steamers.",
  },
  {
    id: "route-welsh-coal",
    name: "Welsh steam coal route",
    medium: "sea",
    startYear: 1860,
    endYear: 1939,
    path: [
      [-3.15, 51.38], [-4.8, 51.2], [-6.1, 50.2], [-6.2, 49.6], [-9.8, 43.5], [-9.7, 38], [-8.7, 36.6], [-5.7, 35.95],
      [-2, 36.2], [5, 37.8], [11, 37.7], [11.6, 36.9], [15, 35.4], [25, 33.3], [31.6, 31.8], [32.33, 31.4],
    ],
    goods: ["steam coal", "grain", "iron ore"],
    summary:
      "Cardiff sent steam coal to the bunkering stations where steamers refuelled, from Gibraltar to Port Said. In 1913 Britain exported more than 70 million tonnes of coal in all. Oil then slowly took its place.",
  },
  {
    id: "route-amazon-rubber",
    name: "Amazon rubber route",
    medium: "river",
    startYear: 1870,
    endYear: 1915,
    path: [
      [-73.2, -3.75], [-71.8, -3.4], [-69.95, -4.2], [-67.8, -2.8], [-64.7, -3.35], [-61.5, -3.6], [-59.95, -3.15],
      [-58.4, -3.15], [-56.7, -2.6], [-54.7, -2.4], [-52.6, -1.5], [-51, -1.4], [-50.3, -1.75], [-49.2, -1.65],
      [-48.5, -1.4],
    ],
    goods: ["rubber", "tools", "cloth", "tinned food"],
    summary:
      "Rubber from wild trees went down the Amazon by steamer through Manaus and Belém. Debt held many tappers captive; on the Putumayo, Indigenous people were tortured and killed. Asian plantations ended the boom after 1910.",
  },
  {
    id: "route-nitrate",
    name: "Chilean nitrate route",
    medium: "sea",
    startYear: 1880,
    endYear: 1930,
    path: [
      [-70.3, -20.2], [-76, -30], [-80, -45], [-77, -55.5], [-67, -57], [-56, -51], [-36, -30], [-29, -5], [-29, 18],
      [-23, 40], [-8, 48.9], [-4, 49.6], [0.5, 50.4], [1.5, 51.1], [3.5, 53], [7.8, 54.05],
    ],
    goods: ["sodium nitrate", "iodine", "coal"],
    summary:
      "Big sailing ships carried nitrate from the Atacama Desert round Cape Horn to Hamburg and other ports, for fertiliser and explosives. Chile exported about 2.7 million tonnes in 1913. Synthetic ammonia then ruined the trade.",
  },
  {
    id: "route-gulf-oil",
    name: "Gulf oil route to Japan",
    medium: "sea",
    startYear: 1950,
    endYear: 2025,
    path: [
      [50.3, 26.8], [52.5, 26.3], [56.4, 26.45], [57.1, 25.4], [60.5, 23.5], [70, 14.5], [77, 7.4], [80.5, 5.4],
      [95, 6.2], [98.5, 5.2], [101.2, 2.7], [103.6, 1.15], [104.8, 1.4], [109.5, 8], [115, 16], [120.8, 20.8],
      [128.8, 28.2], [132, 30.3], [138.5, 33.8], [139.7, 34.9],
    ],
    goods: ["crude oil", "liquefied gas", "cars"],
    summary:
      "Tankers have carried Gulf oil through the straits of Hormuz and Malacca to East Asia since the 1950s. In 2023 about 20 million barrels a day passed Hormuz, close to a fifth of world consumption.",
  },
];
