import type { TerritoryZone } from "@/types/chronicle";

export const territories: readonly TerritoryZone[] = [
  {
    id: "buddha-terr-maurya",
    name: "Maurya Empire of Ashoka",
    startYear: -260,
    endYear: -185,
    color: "#b08a3e",
    eventId: "buddha-ashoka",
    polygon: [
      [66, 31], [70, 34.8], [74.5, 35], [77, 31.5], [80.5, 29], [85, 27], [89, 26.5], [91, 24.5],
      [90.5, 22.5], [87, 21.5], [84.8, 19], [81.5, 16.3], [80, 14.5], [77.5, 13.5], [74.6, 14.5], [73, 18],
      [72.7, 21], [69.5, 21], [68.5, 23.6], [66.8, 25.3], [62.5, 25.3], [62, 29],
    ],
  },
  {
    id: "buddha-terr-lanka",
    name: "Kingdom of Anuradhapura",
    startYear: -377,
    endYear: 993,
    color: "#5f7d5c",
    eventId: "buddha-lanka",
    polygon: [
      [79.9, 9.75], [80.3, 9.8], [80.95, 9], [81.35, 8.4], [81.85, 7.4], [81.6, 6.5], [80.6, 5.95], [80.1, 6.2],
      [79.85, 7.2], [79.85, 8.2], [80.05, 9],
    ],
  },
  {
    id: "buddha-terr-kushan",
    name: "Kushan Empire",
    startYear: 80,
    endYear: 250,
    color: "#a8674f",
    eventId: "buddha-gandhara",
    polygon: [
      [66, 38.2], [69, 39], [71.5, 37.5], [74.5, 37], [76.5, 34.5], [77.5, 31], [80, 28.5], [83.5, 26.5],
      [83, 25], [79, 25.5], [75.5, 26], [72.5, 27.5], [69, 27], [67, 29.5], [65.5, 33], [64.5, 36],
    ],
  },
  {
    id: "buddha-terr-gupta",
    name: "Gupta Empire",
    startYear: 350,
    endYear: 550,
    color: "#b08a3e",
    eventId: "buddha-nalanda",
    polygon: [
      [72.5, 21.5], [74, 24.5], [76, 29.5], [78, 30.3], [82, 28], [86, 26.7], [89.5, 26.3], [91, 24],
      [90.3, 22.3], [87.5, 21.6], [84.5, 22], [80.5, 22.3], [76.5, 22.2],
    ],
  },
  {
    id: "buddha-terr-tibet",
    name: "Tibetan Empire",
    startYear: 650,
    endYear: 842,
    color: "#7f5f6e",
    eventId: "buddha-samye",
    polygon: [
      [78, 33], [79.5, 36.5], [84, 38], [90, 39], [95, 40.3], [100, 39], [103.5, 36], [104, 33],
      [101.5, 30], [98.5, 27.5], [94, 28], [89, 27.5], [84, 28.8], [80.5, 30.5],
    ],
  },
  {
    id: "buddha-terr-shailendra",
    name: "Central Java under the Shailendras",
    startYear: 750,
    endYear: 860,
    color: "#4f7f86",
    eventId: "buddha-borobudur",
    polygon: [
      [108.8, -6.8], [109.5, -6.9], [110.4, -6.95], [110.9, -6.45], [111.5, -6.65], [112.3, -6.95], [112.4, -8.2], [111.3, -8.25],
      [110.2, -8], [109, -7.7],
    ],
  },
  {
    id: "buddha-terr-pala",
    name: "Pala kingdom, patron of the monasteries",
    startYear: 770,
    endYear: 1174,
    color: "#8a7a4a",
    eventId: "buddha-monasteries-fall",
    polygon: [
      [83, 25], [84.5, 27], [88, 26.8], [90, 26], [92, 24.8], [91.5, 22.8], [89, 21.8], [87.5, 21.7],
      [86, 23.5], [84, 24],
    ],
  },
];
