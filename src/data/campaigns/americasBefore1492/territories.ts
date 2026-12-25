import type { TerritoryZone } from "@/types/chronicle";

export const territories: readonly TerritoryZone[] = [
  {
    id: "amer-terr-olmec",
    name: "Olmec heartland",
    startYear: -1400,
    endYear: -400,
    color: "#8a9a5b",
    eventId: "amer-san-lorenzo",
    polygon: [
      [-96.0, 18.75], [-95.4, 18.72], [-94.9, 18.55], [-94.5, 18.17], [-93.9, 18.35], [-93.2, 18.42], [-93.0, 17.95],
      [-93.5, 17.55], [-94.2, 17.2], [-95.0, 17.15], [-95.6, 17.6], [-96.0, 18.15],
    ],
  },
  {
    id: "amer-terr-chavin",
    name: "Sphere of the Chavín cult",
    startYear: -900,
    endYear: -400,
    color: "#a8744a",
    eventId: "amer-chavin",
    polygon: [
      [-79.6, -7.2], [-78.5, -6.6], [-77.7, -7.2], [-76.9, -8.8], [-76.1, -10.4], [-75.0, -12.2], [-74.4, -13.4],
      [-75.2, -14.6], [-76.2, -13.9], [-77.1, -12.0], [-78.1, -10.1], [-79.0, -8.2],
    ],
  },
  {
    id: "amer-terr-teotihuacan",
    name: "Teotihuacan and its hinterland",
    startYear: 100,
    endYear: 550,
    color: "#b0703f",
    eventId: "amer-teotihuacan",
    polygon: [
      [-100.2, 20.4], [-99.2, 20.9], [-98.2, 20.6], [-97.4, 20.0], [-97.2, 19.2], [-97.7, 18.5], [-98.7, 18.3],
      [-99.7, 18.6], [-100.3, 19.4],
    ],
  },
  {
    id: "amer-terr-maya",
    name: "Maya city-states",
    startYear: 250,
    endYear: 1492,
    color: "#5f8f7a",
    eventId: "amer-pakal",
    polygon: [
      [-90.4, 21.1], [-88.9, 21.4], [-87.3, 21.5], [-86.9, 20.8], [-87.5, 19.6], [-88.0, 18.4], [-88.4, 17.0], [-88.9, 15.8],
      [-88.5, 14.9], [-89.4, 14.3], [-90.8, 14.2], [-92.0, 14.8], [-92.2, 16.0], [-92.6, 17.2], [-92.3, 18.1], [-91.0, 18.6],
      [-90.6, 19.7],
    ],
  },
  {
    id: "amer-terr-wari",
    name: "Wari sphere",
    startYear: 600,
    endYear: 1000,
    color: "#9a6a5a",
    eventId: "amer-tiwanaku",
    polygon: [
      [-78.6, -7.6], [-77.6, -7.8], [-76.6, -9.4], [-75.3, -11.2], [-73.6, -12.6], [-71.6, -13.2], [-71.3, -14.0],
      [-72.2, -15.4], [-73.4, -16.2], [-75.0, -15.3], [-76.2, -13.8], [-77.1, -12.0], [-78.2, -9.9],
    ],
  },
  {
    id: "amer-terr-tiwanaku",
    name: "Tiwanaku sphere",
    startYear: 500,
    endYear: 1000,
    color: "#5f7f99",
    eventId: "amer-tiwanaku",
    polygon: [
      [-70.4, -14.7], [-69.2, -14.9], [-67.9, -16.3], [-66.2, -17.0], [-65.6, -18.0], [-66.8, -19.4], [-68.4, -20.0],
      [-69.9, -19.4], [-70.3, -18.3], [-71.3, -17.5], [-71.0, -16.0],
    ],
  },
  {
    id: "amer-terr-cahokia",
    name: "Cahokia and the Mississippian world",
    startYear: 1050,
    endYear: 1400,
    color: "#a89050",
    eventId: "amer-cahokia",
    polygon: [
      [-91.3, 40.2], [-89.8, 40.6], [-88.4, 39.4], [-87.2, 38.1], [-85.4, 36.4], [-84.0, 34.9], [-84.4, 33.2], [-86.6, 32.2],
      [-88.8, 32.6], [-90.8, 33.0], [-91.8, 34.6], [-91.6, 36.6], [-91.9, 38.6],
    ],
  },
  {
    id: "amer-terr-taino",
    name: "Taíno chiefdoms",
    startYear: 1200,
    endYear: 1492,
    color: "#4f8a8b",
    eventId: "amer-caguana",
    polygon: [
      [-77.6, 20.1], [-76.2, 21.4], [-74.4, 20.5], [-73.0, 20.2], [-71.0, 20.1], [-69.0, 19.6], [-67.2, 18.7], [-65.4, 18.6],
      [-65.5, 17.8], [-67.3, 17.7], [-68.8, 17.9], [-70.8, 17.5], [-72.6, 17.9], [-74.7, 18.2], [-74.4, 19.6],
    ],
  },
  {
    id: "amer-terr-chimor",
    name: "Kingdom of Chimor",
    startYear: 1100,
    endYear: 1470,
    color: "#7a6a8a",
    eventId: "amer-chan-chan",
    polygon: [
      [-80.5, -3.6], [-79.9, -4.6], [-79.5, -5.8], [-78.9, -7.2], [-78.3, -8.4], [-77.7, -9.7], [-77.1, -11.0], [-77.6, -11.3],
      [-78.3, -10.0], [-78.8, -8.5], [-79.7, -7.2], [-80.8, -6.3], [-81.2, -5.0], [-80.9, -4.0],
    ],
  },
];
