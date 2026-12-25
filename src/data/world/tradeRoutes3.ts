import type { TradeRoute } from "@/types/world";

export const routes3: readonly TradeRoute[] = [
  {
    id: "route-lapita-obsidian",
    name: "Lapita obsidian route",
    medium: "sea",
    startYear: -1300,
    endYear: -800,
    path: [
      [150.1, -5], [150.83, -4.57], [152.1, -3.95], [152.55, -4.4], [152.75, -5], [154.2, -6.1], [155.2, -7.2],
      [156.3, -8.5], [158.8, -9.4], [160.5, -10.3], [162.3, -11.1], [166.5, -11.1], [167.1, -13.1], [167.1, -14.5],
      [167.55, -15.85], [167.92, -16.6], [167.88, -17.25], [168.05, -17.85], [172.5, -17.95], [177.1, -17.8],
    ],
    goods: ["obsidian", "pottery", "shell ornaments"],
    summary:
      "Obsidian from Talasea, on New Britain, travelled in Lapita canoes as far as Fiji, more than 3,000 km away. It lets archaeologists trace contacts between distant islands.",
  },
  {
    id: "route-grand-trunk-road",
    name: "Grand Trunk Road",
    medium: "land",
    startYear: -300,
    endYear: 2025,
    path: [
      [90.6, 23.65], [88.25, 24.2], [86.98, 23.68], [85.14, 25.6], [82.97, 25.32], [81.85, 25.43], [80.33, 26.45],
      [78.02, 27.18], [77.21, 28.65], [76.78, 30.37], [74.87, 31.63], [74.34, 31.56], [73.05, 33.6], [71.57, 34.01],
      [70.45, 34.43], [69.17, 34.53],
    ],
    goods: ["textiles", "grain", "horses", "indigo", "spices"],
    summary:
      "A royal road crossed northern India under the Mauryas. Sher Shah Suri rebuilt it in the 1540s with inns, and the British paved it in the 1800s. It still links Bengal to Kabul.",
  },
  {
    id: "route-spondylus",
    name: "Spondylus shell route",
    medium: "sea",
    startYear: 500,
    endYear: 1532,
    path: [
      [-81, -1.6], [-81.2, -2.4], [-80.9, -3.3], [-81.5, -4.3], [-81.5, -5.2], [-81.3, -6.2], [-80.1, -7.3],
      [-79.2, -8.3], [-78.6, -9.8], [-77.5, -11.8], [-76.5, -13.3],
    ],
    goods: ["spondylus shells", "cotton cloth", "copper", "silver"],
    summary:
      "Balsa rafts with sails carried the red spondylus shell from the warm waters of Ecuador to Peru, where it was offered to the gods. A Spanish crew met one at sea around 1526.",
  },
  {
    id: "route-bornu-road",
    name: "Bornu road across the Sahara",
    medium: "land",
    startYear: 800,
    endYear: 1900,
    path: [
      [13.18, 32.88], [12.98, 31.45], [13.98, 29.1], [14.27, 27.55], [14.43, 27.04], [13.92, 25.91], [14.5, 24.3],
      [13.6, 22.2], [12.92, 18.69], [12.6, 16.8], [13.11, 14.25], [13.57, 12.92],
    ],
    goods: ["enslaved people", "salt", "horses", "textiles", "ivory"],
    summary:
      "From Lake Chad, caravans crossed the Kawar oases and the Fezzan to Tripoli. Kanem and Bornu sent captives north, many of whom died on the way, and received horses, cloth and weapons.",
  },
  {
    id: "route-volga",
    name: "Volga trade route",
    medium: "river",
    startYear: 800,
    endYear: 1000,
    path: [
      [32.3, 60], [33.5, 60.75], [35.6, 60.9], [37.7, 60], [38.9, 58.1], [40.2, 57.7], [44, 56.33], [49.05, 55],
      [48.4, 53.3], [46, 51.5], [44.6, 48.7], [47.9, 46], [48.9, 43.5], [50.2, 41.2], [51.3, 38.5], [51.6, 36.9],
    ],
    goods: ["furs", "captives", "silver coins", "honey", "swords"],
    summary:
      "Furs and captives went down the Volga to the markets of the Bulgars and the Khazars, then over the Caspian. Payment came in Arab silver coins, which are still found by the thousand in Scandinavia.",
  },
  {
    id: "route-maya-canoes",
    name: "Maya canoe route",
    medium: "sea",
    startYear: 900,
    endYear: 1520,
    path: [
      [-92, 18.75], [-91.4, 19.1], [-90.75, 19.9], [-90.6, 20.9], [-90, 21.4], [-88.2, 21.75], [-86.7, 21.6],
      [-86.75, 20.5], [-87.2, 19.4], [-87.6, 18.2], [-88, 17], [-88.4, 16.1], [-87.8, 15.95],
    ],
    goods: ["salt", "cacao", "obsidian", "cotton cloth", "honey"],
    summary:
      "Large dugout canoes carried salt, cacao, cloth and obsidian round the Yucatán Peninsula, from the Gulf of Mexico to Honduras. In 1502 Columbus met one of them loaded with trade goods off the Bay Islands.",
  },
  {
    id: "route-australian-ochre",
    name: "Ochre and pituri paths",
    medium: "land",
    startYear: 1000,
    endYear: 1900,
    path: [
      [138.4, -31.13], [138.4, -30.6], [138.06, -29.65], [138.6, -28.6], [138.9, -27.2], [139.35, -25.9],
      [139.47, -24.35], [139.9, -22.9], [140.5, -20.7], [140.75, -19], [141.07, -17.67],
    ],
    goods: ["red ochre", "pituri", "grindstones", "shells"],
    summary:
      "From waterhole to waterhole, Aboriginal peoples exchanged red ochre from the Flinders Ranges, grindstones and pituri, a plant containing nicotine. Records date from the 1800s; the paths are older, by an unknown span.",
  },
  {
    id: "route-columbia-river",
    name: "Columbia River exchange",
    medium: "river",
    startYear: 1000,
    endYear: 1850,
    path: [
      [-123.95, 46.25], [-123.1, 46.15], [-122.75, 45.7], [-121.9, 45.66], [-121, 45.65], [-119.3, 45.93],
      [-119, 46.1], [-118, 46.6], [-117.03, 46.42], [-115.9, 46.2], [-114.58, 46.64], [-114, 46.87],
    ],
    goods: ["dried salmon", "dentalium shells", "hides", "horses", "captives"],
    summary:
      "At Celilo Falls and The Dalles, Wasco and Wishram hosts met peoples from the coast and the interior. Dried salmon, shells and hides changed hands, and captives too. A dam flooded the falls in 1957.",
  },
  {
    id: "route-mississippi",
    name: "Mississippi River exchange",
    medium: "river",
    startYear: 1050,
    endYear: 1350,
    path: [
      [-89.4, 29.2], [-90.05, 29.95], [-91.2, 30.45], [-91.42, 31.55], [-91, 33.4], [-90.1, 35.1], [-89.2, 36.95],
      [-90.06, 38.65], [-91.1, 40.4], [-90.55, 41.5], [-91.2, 43.05], [-92.1, 44.4], [-93, 44.95],
    ],
    goods: ["marine shells", "copper", "salt", "chert"],
    summary:
      "Cahokia, near today's St. Louis, stood at the heart of river exchange. Shells came up from the Gulf of Mexico, copper down from the Great Lakes, and stone and salt from places in between.",
  },
  {
    id: "route-champagne-fairs",
    name: "Road of the Champagne fairs",
    medium: "land",
    startYear: 1150,
    endYear: 1300,
    path: [
      [3.22, 51.21], [3.06, 50.63], [2.77, 50.29], [3.4, 49.56], [4.03, 49.25], [4.36, 48.96], [4.07, 48.3],
      [4.71, 48.23], [5.33, 47.87], [6.02, 47.24], [6.36, 46.9], [6.63, 46.52], [7.07, 46.1], [7.17, 45.87],
      [7.32, 45.74], [7.87, 45.47], [9.19, 45.46], [8.93, 44.41],
    ],
    goods: ["wool cloth", "spices", "silk", "leather", "credit"],
    summary:
      "Six fairs a year, held in turn at Troyes, Provins, Lagny and Bar-sur-Aube, brought Flemish cloth makers and Italian merchants together. Debts were settled there by letter, an early form of international banking.",
  },
  {
    id: "route-stockfish-bergen",
    name: "Bergen stockfish route",
    medium: "sea",
    startYear: 1360,
    endYear: 1754,
    path: [
      [14.4, 68.1], [12.5, 67], [10.8, 65.2], [8.2, 63.8], [5, 62.4], [4.5, 61], [5.05, 60.4], [4.75, 60.1],
      [4.7, 59.2], [6.3, 57.7], [8.5, 57.9], [10.7, 58], [11.4, 56.8], [10.95, 55.8], [10.95, 55.2], [10.92, 54.77],
      [11.4, 54.42], [11.3, 54.2], [10.92, 53.98],
    ],
    goods: ["stockfish", "grain", "beer", "flour"],
    summary:
      "Cod dried on racks in Lofoten was sold at Bergen, where merchants of the Hanseatic League ran an office from about 1360. Their ships took it to Lübeck and brought back the grain Norway lacked.",
  },
];
