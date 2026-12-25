import type { TerritoryZone } from "@/types/chronicle";

export const territories: readonly TerritoryZone[] = [
  {
    id: "sea-terr-funan",
    name: "Funan",
    startYear: 150,
    endYear: 600,
    color: "#b08a4a",
    eventId: "sea-funan",
    polygon: [
      [102.9, 11.3], [103.7, 10.6], [104.6, 10.3], [104.9, 9.6], [104.8, 8.7], [106.2, 9.4], [107.0, 10.4], [107.1, 11.4],
      [106.0, 12.4], [105.0, 13.0], [103.6, 12.6],
    ],
  },
  {
    id: "sea-terr-champa",
    name: "Champa",
    startYear: 400,
    endYear: 1471,
    color: "#a8604a",
    eventId: "sea-my-son",
    polygon: [
      [106.6, 17.6], [107.5, 16.8], [108.3, 16.1], [108.9, 15.3], [109.2, 14.0], [109.4, 12.8], [109.2, 11.7], [108.3, 10.9],
      [107.7, 10.9], [108.3, 12.2], [108.3, 13.8], [107.6, 15.2], [106.8, 16.3], [106.2, 17.2],
    ],
  },
  {
    id: "sea-terr-srivijaya",
    name: "Srivijaya's sphere of influence",
    startYear: 683,
    endYear: 1100,
    color: "#4f7f86",
    eventId: "sea-srivijaya",
    polygon: [
      [95.4, 5.4], [98.0, 4.6], [100.0, 6.6], [101.5, 6.8], [103.3, 4.8], [104.2, 1.8], [104.8, -0.2], [106.2, -2.0],
      [106.0, -5.6], [104.6, -5.8], [102.4, -4.0], [100.8, -1.8], [99.0, 0.6], [97.2, 3.0],
    ],
  },
  {
    id: "sea-terr-pagan",
    name: "Pagan Kingdom",
    startYear: 1057,
    endYear: 1287,
    color: "#8f7a3a",
    eventId: "sea-pagan",
    polygon: [
      [94.3, 23.8], [95.8, 24.2], [97.0, 23.0], [97.2, 21.0], [97.0, 19.0], [97.7, 16.9], [98.4, 14.2], [97.8, 14.6],
      [97.4, 16.3], [96.2, 16.4], [94.6, 15.9], [94.4, 17.6], [94.2, 19.4], [93.9, 21.6],
    ],
  },
  {
    id: "sea-terr-khmer",
    name: "Khmer Empire",
    startYear: 1120,
    endYear: 1300,
    color: "#7a5a72",
    eventId: "sea-angkor-wat",
    polygon: [
      [99.8, 13.2], [99.8, 15.2], [100.2, 17.2], [102.2, 18.1], [104.4, 17.7], [105.6, 16.2], [107.0, 14.8], [107.4, 12.6],
      [106.9, 10.5], [105.2, 8.9], [104.7, 10.2], [103.2, 10.9], [102.2, 12.1], [100.9, 12.8], [100.5, 13.5],
    ],
  },
  {
    id: "sea-terr-dai-viet",
    name: "Đại Việt",
    startYear: 1010,
    endYear: 1471,
    color: "#5d8a5f",
    eventId: "sea-thang-long",
    polygon: [
      [103.8, 22.4], [105.3, 23.0], [106.7, 22.4], [107.9, 21.5], [106.8, 20.6], [106.0, 19.8], [105.8, 18.8], [106.5, 17.9],
      [105.6, 18.1], [104.6, 19.2], [104.4, 20.4], [103.6, 21.2],
    ],
  },
  {
    id: "sea-terr-sukhothai",
    name: "Sukhothai",
    startYear: 1292,
    endYear: 1378,
    color: "#a37a52",
    eventId: "sea-sukhothai",
    polygon: [
      [98.9, 17.2], [99.5, 18.0], [100.5, 18.1], [101.2, 17.4], [101.0, 16.3], [100.3, 15.6], [99.6, 15.7], [99.0, 16.4],
    ],
  },
  {
    id: "sea-terr-majapahit",
    name: "Majapahit heartland in Java and Bali",
    startYear: 1293,
    endYear: 1500,
    color: "#b5653a",
    eventId: "sea-majapahit",
    polygon: [
      [108.6, -6.8], [110.4, -6.9], [110.9, -6.4], [111.7, -6.7], [112.8, -6.9], [114.1, -6.9], [114.4, -7.8], [115.7, -8.3],
      [115.2, -8.8], [114.4, -8.7], [112.5, -8.4], [110.5, -8.1], [108.8, -7.7],
    ],
  },
  {
    id: "sea-terr-malacca",
    name: "Sultanate of Malacca",
    startYear: 1405,
    endYear: 1511,
    color: "#3f6f80",
    eventId: "sea-malacca",
    polygon: [
      [100.6, 5.0], [101.8, 5.4], [103.3, 4.8], [103.5, 3.2], [104.3, 1.4], [104.0, 0.4], [103.0, -0.2], [102.0, 0.4],
      [101.2, 1.6], [101.0, 3.0], [100.5, 4.0],
    ],
  },
];
