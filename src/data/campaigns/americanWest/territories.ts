import type { TerritoryZone } from "@/types/chronicle";

export const territories: readonly TerritoryZone[] = [
  {
    id: "west-terr-reserve",
    name: "Lands reserved to the Native nations",
    startYear: 1763,
    endYear: 1783,
    color: "#7d8a57",
    eventId: "west-proclamation",
    polygon: [
      [-75.5, 43.5], [-77.5, 41.8], [-79.5, 39.6], [-80.5, 37.6], [-82.5, 36.2], [-84, 34.8], [-83.6, 33], [-85, 31.2],
      [-89.5, 31], [-91.3, 31.8], [-90.9, 33.9], [-89.6, 36.5], [-90.2, 38.7], [-91.2, 40.5], [-90.8, 42.8], [-92.8, 45],
      [-90, 46.8], [-85, 46.3], [-82.6, 45], [-82.4, 42.9], [-79.5, 42.9],
    ],
  },
  {
    id: "west-terr-cherokee",
    name: "Cherokee Nation",
    startYear: 1819,
    endYear: 1838,
    color: "#5d8a7a",
    eventId: "west-syllabary",
    polygon: [
      [-85.4, 35.3], [-84.8, 35.5], [-84.3, 35.6], [-83.4, 35.3], [-83.6, 34.9], [-84.2, 34.3], [-85.4, 34.1], [-86.2, 34.3],
      [-86, 34.9],
    ],
  },
  {
    id: "west-terr-louisiana",
    name: "Louisiana, as France sold it",
    startYear: 1803,
    endYear: 1821,
    color: "#6f86a3",
    eventId: "west-louisiana",
    polygon: [
      [-89.3, 29.2], [-90.5, 30.6], [-91.5, 31.3], [-91, 33.9], [-89.5, 36.6], [-90.3, 38.8], [-91.2, 40.7], [-91, 43],
      [-93, 45], [-95.2, 47.3], [-95.1, 49], [-105, 49], [-113.3, 48.8], [-112.5, 46.3], [-113.3, 44.9], [-110, 43.2],
      [-106.4, 41], [-106.2, 39.1], [-102.1, 38], [-100, 37.7], [-100, 34.5], [-96.8, 33.8], [-94.1, 33.4], [-93.9, 31.2],
      [-93.7, 29.8],
    ],
  },
  {
    id: "west-terr-mexico",
    name: "Northern Mexico before the war",
    startYear: 1821,
    endYear: 1848,
    color: "#a8743c",
    eventId: "west-guadalupe",
    polygon: [
      [-124.2, 42], [-115, 42], [-106.4, 42], [-106.3, 39.2], [-102.1, 38], [-100, 37.7], [-100, 34.5], [-96.8, 33.8],
      [-94.1, 33.4], [-93.8, 29.8], [-97.2, 27.8], [-97.2, 25.9], [-99.3, 26.5], [-101.5, 29.8], [-103.2, 29], [-104.6, 29.8],
      [-106.5, 31.8], [-111, 31.3], [-114.8, 32.5], [-117.1, 32.5], [-120.6, 34.5], [-122.5, 37.3], [-123.8, 39.5],
    ],
  },
  {
    id: "west-terr-comanche",
    name: "Nʉmʉnʉʉ (Comanche) country",
    startYear: 1763,
    endYear: 1875,
    color: "#8f5f4a",
    eventId: "west-bison",
    polygon: [
      [-104.5, 38], [-100.5, 38], [-98.5, 36.5], [-98, 33], [-98.3, 30.6], [-100.5, 29.8], [-102.5, 31], [-104, 33.5],
      [-104.8, 36],
    ],
  },
  {
    id: "west-terr-lakota",
    name: "Lakota lands in the treaty of 1868",
    startYear: 1868,
    endYear: 1877,
    color: "#a0504a",
    eventId: "west-bighorn",
    polygon: [
      [-100.6, 45.9], [-100.4, 44.5], [-99.3, 43.4], [-98.5, 42.9], [-101, 43], [-102.5, 42.2], [-104.2, 42.2], [-106.5, 43.2],
      [-107.5, 44.8], [-106, 45.7], [-104, 46],
    ],
  },
  {
    id: "west-terr-dinetah",
    name: "Dinétah, land of the Diné",
    startYear: 1763,
    endYear: 1890,
    color: "#b08a4e",
    eventId: "west-longwalk",
    polygon: [
      [-111.3, 36.9], [-109.5, 37.3], [-107.3, 37.1], [-106.9, 35.9], [-108, 35.2], [-109.8, 35], [-111.2, 35.4], [-111.6, 36.2],
    ],
  },
  {
    id: "west-terr-nimiipuu",
    name: "Homeland of the Nimíipuu",
    startYear: 1763,
    endYear: 1877,
    color: "#6d7a5a",
    eventId: "west-nimiipuu",
    polygon: [
      [-118.2, 46.3], [-116.8, 46.9], [-115.3, 46.9], [-114.6, 46.3], [-115, 45.3], [-116.2, 45], [-117.4, 45.1], [-118.2, 45.6],
    ],
  },
];
