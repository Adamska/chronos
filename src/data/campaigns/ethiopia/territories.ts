import type { TerritoryZone } from "@/types/chronicle";

export const territories: readonly TerritoryZone[] = [
  {
    id: "ethio-terr-aksum",
    name: "Kingdom of Aksum",
    startYear: -50,
    endYear: 650,
    color: "#7a8a4a",
    eventId: "ethio-aksum-rise",
    polygon: [
      [37, 14.9], [37.9, 16.2], [38.7, 17.6], [39.4, 16], [40.1, 14.9], [41.3, 14.2], [40.7, 13.4], [39.9, 12.7], [38.7, 12.4],
      [37.3, 12.8], [36.6, 13.8],
    ],
  },
  {
    id: "ethio-terr-himyar",
    name: "Himyar under Aksumite rule",
    startYear: 520,
    endYear: 575,
    color: "#a8824c",
    eventId: "ethio-kaleb",
    polygon: [
      [42.8, 16.4], [43, 15], [43.3, 13.3], [43.7, 12.8], [45, 12.9], [46.8, 13.6], [47.4, 14.8], [46.2, 16.2], [44.6, 17.4],
      [43.4, 17.3],
    ],
  },
  {
    id: "ethio-terr-zagwe",
    name: "Zagwe kingdom",
    startYear: 1137,
    endYear: 1270,
    color: "#9a5f45",
    eventId: "ethio-lalibela",
    polygon: [
      [37.4, 14.2], [38.4, 14.8], [39.6, 14.7], [39.9, 13.4], [40, 12], [39.8, 10.8], [38.8, 10.5], [37.8, 11.2], [37.2, 12.5],
    ],
  },
  {
    id: "ethio-terr-solomonic",
    name: "Solomonic Ethiopia",
    startYear: 1270,
    endYear: 1531,
    color: "#7a8a4a",
    eventId: "ethio-yekuno",
    polygon: [
      [36.8, 13.8], [37.8, 14.9], [39.1, 15.4], [39.9, 14.2], [40.1, 12.4], [40.2, 10.6], [40.2, 9.3], [39.6, 8.2], [38.3, 7.6],
      [37.4, 8.6], [36.9, 10.2], [36.4, 11.8],
    ],
  },
  {
    id: "ethio-terr-adal",
    name: "Sultanate of Adal",
    startYear: 1415,
    endYear: 1577,
    color: "#4f7f82",
    eventId: "ethio-shimbra-kure",
    polygon: [
      [40.5, 9], [40.8, 10.4], [41.6, 11.6], [42.6, 12.2], [43.2, 11.5], [44.4, 10.4], [46.2, 10.7], [46.4, 9.6], [44.6, 8.8],
      [42.9, 8.2], [41.4, 8.2],
    ],
  },
  {
    id: "ethio-terr-gondar",
    name: "Kingdom of Gondar",
    startYear: 1632,
    endYear: 1855,
    color: "#8c7440",
    eventId: "ethio-gondar",
    polygon: [
      [36.2, 13.4], [37.6, 14.6], [39, 15.1], [39.8, 14.2], [39.9, 12.6], [39.8, 11], [39.3, 9.8], [38.2, 9.8], [36.9, 10.1],
      [36, 11.2], [35.8, 12.4],
    ],
  },
  {
    id: "ethio-terr-menelik",
    name: "Ethiopian Empire",
    startYear: 1896,
    endYear: 1936,
    color: "#7a8a4a",
    eventId: "ethio-adwa",
    polygon: [
      [36.5, 14.3], [38, 14.7], [39.2, 14.6], [40.8, 14.2], [42.4, 12.5], [41.8, 11], [43, 10.9], [44, 9], [47.9, 8],
      [45, 5], [42, 4.1], [39.5, 3.5], [36, 4.4], [34, 7], [34.2, 10.5], [35.8, 12.6],
    ],
  },
  {
    id: "ethio-terr-italian",
    name: "Italian East Africa",
    startYear: 1936,
    endYear: 1941,
    color: "#6b6f78",
    eventId: "ethio-maychew",
    polygon: [
      [36.4, 14.4], [37, 17], [38.5, 17.9], [39.8, 15.2], [42.6, 12.7], [41.9, 11.1], [43, 10.9], [44, 9], [48, 8.5],
      [49.2, 11.2], [51, 11.8], [50.6, 9], [47.8, 4.3], [44, 1.2], [41.6, -1.6], [41, 2.9], [39.5, 3.5], [36, 4.4],
      [34, 7], [34.2, 10.5], [35.8, 12.6],
    ],
  },
];
