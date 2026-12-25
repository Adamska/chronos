import type { TerritoryZone } from "@/types/chronicle";

export const territories: readonly TerritoryZone[] = [
  {
    id: "slave-terr-makuria",
    name: "Kingdom of Makuria",
    startYear: 650,
    endYear: 1365,
    color: "#a89050",
    eventId: "slave-baqt",
    polygon: [
      [32.5, 23.9], [33.3, 23.2], [32.4, 21.8], [32.2, 20.4], [33.6, 19.8], [34.4, 18.4], [33.6, 17.4], [32.0, 17.7],
      [30.4, 17.6], [29.8, 19.2], [30.2, 20.9], [31.4, 22.6],
    ],
  },
  {
    id: "slave-terr-kanem",
    name: "Kanem-Bornu",
    startYear: 900,
    endYear: 1888,
    color: "#8a9a5b",
    eventId: "slave-zawila",
    polygon: [
      [10.4, 13.6], [11.6, 15.6], [13.4, 17.0], [15.8, 16.6], [17.4, 14.8], [17.0, 12.8], [15.2, 11.6], [12.8, 11.0], [10.9, 11.8],
    ],
  },
  {
    id: "slave-terr-kongo",
    name: "Kingdom of Kongo",
    startYear: 1400,
    endYear: 1888,
    color: "#b0703f",
    eventId: "slave-kongo",
    polygon: [
      [12.3, -5.7], [13.4, -4.9], [15.2, -4.5], [16.6, -5.1], [16.9, -6.6], [16.1, -8.0], [14.6, -8.5], [13.2, -8.4],
      [12.9, -7.4], [12.4, -6.3],
    ],
  },
  {
    id: "slave-terr-palmares",
    name: "Palmares",
    startYear: 1605,
    endYear: 1695,
    color: "#5f8f7a",
    eventId: "slave-palmares",
    polygon: [
      [-36.7, -8.6], [-36.1, -8.5], [-35.7, -8.8], [-35.75, -9.2], [-36.0, -9.5], [-36.5, -9.6], [-36.9, -9.3], [-36.95, -8.9],
    ],
  },
  {
    id: "slave-terr-dahomey",
    name: "Kingdom of Dahomey",
    startYear: 1727,
    endYear: 1888,
    color: "#a8744a",
    eventId: "slave-ouidah",
    polygon: [
      [1.75, 6.3], [2.3, 6.4], [2.45, 6.9], [2.5, 7.5], [2.4, 8.0], [1.9, 8.1], [1.6, 7.7], [1.6, 7.0],
    ],
  },
  {
    id: "slave-terr-saint-domingue",
    name: "Saint-Domingue, later Haiti",
    startYear: 1697,
    endYear: 1888,
    color: "#5f7f99",
    eventId: "slave-haiti",
    polygon: [
      [-73.4, 19.9], [-72.5, 19.95], [-71.75, 19.7], [-71.75, 19.0], [-71.9, 18.4], [-71.8, 18.05], [-72.8, 18.1], [-74.0, 18.05],
      [-74.45, 18.4], [-73.4, 18.55], [-72.5, 18.65], [-72.9, 19.3],
    ],
  },
  {
    id: "slave-terr-cotton",
    name: "Cotton lands of the Deep South",
    startYear: 1800,
    endYear: 1865,
    color: "#7a6a8a",
    eventId: "slave-natchez",
    polygon: [
      [-79.9, 34.6], [-81.2, 34.9], [-84.0, 34.3], [-87.0, 34.9], [-89.8, 35.3], [-91.8, 35.2], [-94.2, 33.6], [-95.8, 31.4],
      [-95.2, 29.6], [-92.6, 30.0], [-90.6, 30.2], [-88.2, 30.8], [-85.4, 31.0], [-82.2, 31.6], [-80.6, 32.8],
    ],
  },
  {
    id: "slave-terr-zanzibar",
    name: "Coast under the sultans of Zanzibar",
    startYear: 1800,
    endYear: 1888,
    color: "#4f8a8b",
    eventId: "slave-zanzibar",
    polygon: [
      [41.6, -1.9], [40.4, -2.8], [39.8, -4.4], [39.6, -5.6], [39.7, -6.6], [39.6, -8.0], [40.0, -9.6], [40.5, -10.6],
      [39.6, -10.7], [38.8, -9.2], [38.3, -7.2], [38.4, -5.2], [39.0, -3.6], [40.6, -1.8],
    ],
  },
  {
    id: "slave-terr-brazil",
    name: "Sugar, gold and coffee lands of Brazil",
    startYear: 1550,
    endYear: 1888,
    color: "#9a6a5a",
    eventId: "slave-brazil",
    polygon: [
      [-35.2, -5.6], [-34.8, -7.6], [-35.6, -9.6], [-37.4, -11.6], [-39.0, -13.4], [-39.2, -17.2], [-40.4, -20.6], [-42.0, -22.9],
      [-44.8, -23.3], [-47.2, -24.4], [-48.4, -22.6], [-47.0, -20.2], [-44.6, -17.6], [-41.8, -14.8], [-39.6, -11.6], [-37.4, -8.8],
      [-36.4, -6.4],
    ],
  },
];
