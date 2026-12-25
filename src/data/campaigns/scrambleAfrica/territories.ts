import type { TerritoryZone } from "@/types/chronicle";

export const territories: readonly TerritoryZone[] = [
  {
    id: "scramble-terr-zulu",
    name: "Zulu kingdom",
    startYear: 1869,
    endYear: 1887,
    color: "#8a7a3e",
    eventId: "scramble-isandlwana",
    polygon: [
      [31.4, -29.2], [31, -28.8], [30.55, -28.4], [30.6, -27.9], [30.9, -27.4], [31.6, -27.2], [32.2, -27.4], [32.6, -27.9], [32.4, -28.5],
      [31.9, -28.9],
    ],
  },
  {
    id: "scramble-terr-wassoulou",
    name: "Samori's Wassoulou state",
    startYear: 1878,
    endYear: 1898,
    color: "#5d7f63",
    eventId: "scramble-samori",
    polygon: [
      [-10.9, 10.8], [-10.2, 11.6], [-9.2, 11.9], [-8.2, 12.1], [-7.2, 11.3], [-6.8, 10.3], [-7.2, 9.3], [-8, 8.6], [-9.3, 8.6],
      [-10.4, 9.1], [-11, 9.9],
    ],
  },
  {
    id: "scramble-terr-asante",
    name: "Asante",
    startYear: 1869,
    endYear: 1902,
    color: "#a88a3f",
    eventId: "scramble-kumasi",
    polygon: [
      [-2.9, 7.6], [-2.2, 8.1], [-1.2, 8], [-0.4, 7.5], [-0.3, 6.8], [-0.9, 6.3], [-1.6, 6], [-2.4, 6.1], [-2.9, 6.7],
    ],
  },
  {
    id: "scramble-terr-mahdist",
    name: "Mahdist state",
    startYear: 1885,
    endYear: 1898,
    color: "#6b7a4a",
    eventId: "scramble-omdurman",
    polygon: [
      [30.4, 20], [32, 20.6], [34.2, 20], [36.2, 18.6], [36.6, 16.8], [36.2, 14.4], [35, 12.6], [34, 11], [32.4, 9.6],
      [30, 9.4], [27, 10], [24.2, 11.4], [23, 13.4], [24.6, 15.6], [27.6, 17.4],
    ],
  },
  {
    id: "scramble-terr-congo",
    name: "Congo Free State",
    startYear: 1885,
    endYear: 1908,
    color: "#a5583c",
    eventId: "scramble-berlin",
    polygon: [
      [12.4, -6], [13.2, -4.9], [15.2, -4.4], [16.2, -2.2], [17.7, -0.6], [18.1, 2.4], [18.6, 4.3], [21, 4.4], [24.4, 5.1],
      [27.4, 5], [30.4, 3.7], [31.2, 2.2], [29.7, 0.6], [29.1, -2.6], [29.3, -5.8], [30.6, -8.3], [28.5, -9.2], [28.6, -12.4],
      [26.8, -11.9], [24, -10.9], [22, -11.1], [21.8, -7.3], [17.5, -8], [16.6, -5.9], [13.4, -5.9],
    ],
  },
  {
    id: "scramble-terr-southwest",
    name: "German South West Africa",
    startYear: 1884,
    endYear: 1914,
    color: "#6f6d73",
    eventId: "scramble-herero-genocide",
    polygon: [
      [11.8, -17.3], [14, -17.4], [18.4, -17.4], [21, -18], [21, -22], [20, -22], [20, -28.4], [18.2, -28.9], [16.5, -28.6],
      [15.2, -26.8], [14.5, -22.8], [13.2, -20],
    ],
  },
  {
    id: "scramble-terr-east-africa",
    name: "German East Africa",
    startYear: 1885,
    endYear: 1914,
    color: "#77706a",
    eventId: "scramble-maji-maji",
    polygon: [
      [39.2, -4.7], [37.6, -3.3], [34, -1], [30.6, -1.1], [29.6, -2.8], [29.4, -5], [30.7, -8.2], [32.9, -9.4], [34, -9.6],
      [34.7, -11.5], [37.5, -11.7], [40.4, -10.5], [39.5, -8.8], [39.4, -7], [38.8, -6],
    ],
  },
  {
    id: "scramble-terr-sokoto",
    name: "Sokoto Caliphate",
    startYear: 1869,
    endYear: 1903,
    color: "#4f7f82",
    eventId: "scramble-nigeria",
    polygon: [
      [3.8, 12.6], [5.2, 13.7], [7.2, 13], [8.9, 12.9], [10.6, 12.2], [12.6, 10.9], [13.9, 9.2], [13.4, 7.4], [11.6, 7.4],
      [9.6, 8.3], [7.2, 8.6], [5.2, 8.6], [4.4, 9.8], [4.3, 11.2],
    ],
  },
];
