import type { TerritoryZone } from "@/types/chronicle";

export const territories: readonly TerritoryZone[] = [
  {
    id: "punic-terr-cities",
    name: "Phoenician city kingdoms",
    startYear: -1200,
    endYear: -332,
    color: "#8a4a63",
    eventId: "punic-purple",
    polygon: [
      [35.8, 35.1], [36.05, 34.9], [36.1, 34.4], [35.85, 34], [35.65, 33.6], [35.4, 33.2], [35.3, 32.8], [35.1, 32.5],
      [34.8, 32.5], [34.9, 32.9], [35, 33.3], [35.2, 33.7], [35.4, 34.1], [35.6, 34.6],
    ],
  },
  {
    id: "punic-terr-africa",
    name: "Carthage and its African lands",
    startYear: -500,
    endYear: -202,
    color: "#a0644f",
    eventId: "punic-carthage",
    polygon: [
      [8.2, 37.1], [9.9, 37.5], [11.2, 37.2], [11.2, 36.6], [10.7, 35.9], [11.2, 35.2], [10.3, 34.2], [11.2, 33.4],
      [13.2, 33.1], [15.3, 32.5], [15.2, 31.9], [13, 32.3], [10.6, 32.9], [9.6, 34], [8.5, 35.2], [8.1, 36.2],
    ],
  },
  {
    id: "punic-terr-islands",
    name: "Carthage's Sardinia and western Sicily",
    startYear: -500,
    endYear: -241,
    color: "#a0644f",
    eventId: "punic-himera",
    polygon: [
      [8, 40.7], [8.3, 41], [9.2, 41.3], [9.9, 40.8], [9.8, 39.2], [11.5, 38.4], [13.4, 38.4], [13.6, 38],
      [13.4, 37.6], [13.1, 37.3], [12.2, 37.4], [11, 38], [9, 38.7], [8.2, 38.8],
    ],
  },
  {
    id: "punic-terr-etruscans",
    name: "Etruscan cities",
    startYear: -650,
    endYear: -350,
    color: "#7a7f4e",
    eventId: "punic-pyrgi",
    polygon: [
      [9.9, 44], [10.6, 44.2], [11.4, 44.7], [12.2, 44.6], [12, 43.9], [12.4, 43.2], [12.5, 42.4], [12.4, 41.9],
      [11.8, 41.9], [10.9, 42.3], [10.2, 42.6], [10.2, 43.5],
    ],
  },
  {
    id: "punic-terr-greeks",
    name: "Greek Sicily and southern Italy",
    startYear: -650,
    endYear: -241,
    color: "#5f7d8c",
    eventId: "punic-himera",
    polygon: [
      [13.7, 38.1], [14.8, 38.3], [15.6, 38.4], [15.7, 39.6], [16.4, 40.2], [17.2, 40.6], [17.4, 40.2], [16.8, 39.6],
      [17.3, 39], [16.6, 38.3], [16, 37.8], [15.5, 37.2], [15.2, 36.6], [14.2, 36.9], [13.3, 37.3], [13.6, 37.7],
    ],
  },
  {
    id: "punic-terr-spain",
    name: "Barcid Spain",
    startYear: -237,
    endYear: -206,
    color: "#a0644f",
    eventId: "punic-newcarthage",
    polygon: [
      [-7.3, 37.1], [-6.4, 36.6], [-5.6, 36], [-4.4, 36.6], [-2.2, 36.7], [-0.7, 37.6], [0.2, 38.8], [-0.4, 39.6],
      [-1.8, 39.6], [-3.4, 39], [-5.2, 38.4], [-6.8, 38],
    ],
  },
  {
    id: "punic-terr-rome",
    name: "Rome and its Italian allies",
    startYear: -264,
    endYear: -146,
    color: "#8f3f38",
    eventId: "punic-cannae",
    polygon: [
      [10, 43.9], [11.5, 44.1], [13, 43.9], [14, 42.8], [15.2, 42], [16.2, 41.9], [18.5, 40.2], [18.2, 39.8],
      [17, 40.4], [17.2, 39], [16.1, 37.9], [15.6, 38.2], [15.6, 39.9], [14.3, 40.6], [12.2, 41.7], [10.4, 42.6],
    ],
  },
  {
    id: "punic-terr-numidia",
    name: "Kingdom of Numidia",
    startYear: -202,
    endYear: -146,
    color: "#6d7a5a",
    eventId: "punic-legacy",
    polygon: [
      [-1.8, 35.2], [1, 36.5], [4, 37], [7, 37.1], [8.6, 37], [9, 36.2], [9.3, 35.2], [9.7, 34.2],
      [8, 34.2], [5, 35], [2, 34.9], [0, 34.4],
    ],
  },
];
