import type { Trail } from "@/types/atlas";
import { story } from "./stories/ibnBattutaJourney";

export const ibnBattutaJourneyTrail: Trail = {
  id: "journey-ibn-battuta",
  kind: "journey",
  title: "Ibn Battuta's Rihla",
  subtitle: "Three decades across the Dar al-Islam, from the Maghreb to China",
  summary:
    "In 1325 a young Moroccan legal scholar left Tangier for the pilgrimage to Mecca and did not settle again for nearly thirty years. Travelling along the caravan roads, monsoon sea lanes and courts of the fourteenth-century Islamic world, he reached East Africa, India, the Maldives and China, then dictated his memories to Ibn Juzayy in Fez.",
  accent: "#5fb3a8",
  keywords: [
    "ibn battuta", "rihla", "travels", "hajj", "tangier", "mecca", "kilwa", "delhi sultanate", "muhammad bin tughluq",
    "maldives", "quanzhou", "zaitun", "mali empire", "mansa sulayman", "ibn juzayy", "monsoon",
  ],
  stops: [
    {
      id: "battuta-tangier",
      year: 1325,
      place: "Tangier, Marinid Morocco",
      coordinates: [-5.81, 35.77],
      title: "Setting Out from Tangier",
      summary:
        "At twenty-one, Ibn Battuta left his home city for the hajj, riding east along the North African coast. He would not see Morocco again until 1349.",
      whyHere:
        "Tangier faces Europe across the Strait of Gibraltar at the far western end of the Islamic world. From there the only practical road to Mecca ran east along the coastal plain of the Maghreb, linking a chain of port cities to Egypt.",
      wikipediaSlug: "Tangier",
      layer: "science",
      arrivedBy: "migration",
      keyFigures: ["Ibn Battuta"],
      primarySource: {
        excerpt:
          "I set out alone, having neither fellow-traveller in whose companionship I might find cheer, nor caravan whose part I might join.",
        attribution: "Ibn Battuta, Travels in Asia and Africa 1325-1354, trans. H. A. R. Gibb (1929)",
      },
    },
    {
      id: "battuta-cairo",
      year: 1326,
      place: "Cairo, Mamluk Sultanate",
      coordinates: [31.24, 30.04],
      via: [[-1.3, 34.9], [3, 36.2], [6.6, 36.3], [9.9, 36.5], [9.9, 35.3], [10, 33.8], [13.2, 32.55], [15, 32], [17.2, 30.9], [20.2, 30.6], [23, 31.4], [26.5, 31.2], [29.4, 30.7]],
      title: "In the Mamluk Metropolis",
      summary:
        "Cairo, capital of the Mamluk sultan al-Nasir Muhammad, was one of the greatest cities of the age. He travelled up the Nile to the Red Sea port of Aydhab, but a local revolt stopped the crossing and he turned back.",
      whyHere:
        "Cairo sits where the Nile valley opens into the Delta, controlling the river traffic of Egypt and the overland link between Africa and Asia. Red Sea spices reached the Mediterranean through its markets.",
      wikipediaSlug: "Cairo",
      layer: "trade",
      arrivedBy: "migration",
      keyFigures: ["al-Nasir Muhammad"],
    },
    {
      id: "battuta-damascus",
      year: 1326,
      place: "Damascus, Mamluk Syria",
      coordinates: [36.29, 33.51],
      via: [[32.3, 31.1], [34.5, 31.5], [35.2, 31.8]],
      title: "Joining the Syrian Hajj Caravan",
      summary:
        "Blocked on the Red Sea route, he crossed Sinai and Palestine to Damascus, where he studied with its scholars during Ramadan. He then joined the great annual pilgrim caravan south to the Hejaz.",
      whyHere:
        "Damascus lies in the Ghouta oasis on the desert edge, the natural assembly point for caravans heading south. The road to Medina followed a chain of wells and stations along the inland plateau east of the Red Sea mountains.",
      wikipediaSlug: "Damascus",
      layer: "trade",
      arrivedBy: "migration",
    },
    {
      id: "battuta-mecca",
      year: 1326,
      place: "Mecca, Hejaz",
      coordinates: [39.83, 21.42],
      via: [[36.6, 28.4], [39.6, 24.5]],
      title: "The First Pilgrimage Completed",
      summary:
        "He completed the hajj and, rather than going home, decided to keep travelling. In the following years he toured Iraq and Persia and spent long spells studying in Mecca.",
      whyHere:
        "Mecca, in a dry valley of the Hejaz mountains, drew pilgrims from every Muslim land each year. Its caravans and scholarly networks made it the ideal place for a learned traveller to find patrons and companions bound for anywhere.",
      wikipediaSlug: "Mecca",
      layer: "science",
      arrivedBy: "migration",
    },
    {
      id: "battuta-kilwa",
      year: 1331,
      place: "Kilwa Kisiwani, Swahili coast",
      coordinates: [39.51, -8.96],
      via: [[39.1, 21.4], [40.6, 17.2], [42.9, 13], [44.6, 12.2], [51.6, 12.4], [51.6, 10], [51.39, 10.4], [51.14, 10.6], [50.94, 10.55], [49, 8.6], [45.94, 2.5], [46, 2.4], [40.4, -3.8]],
      title: "Down the Swahili Coast to Kilwa",
      summary:
        "Sailing from Aden past Mogadishu and Mombasa, he reached Kilwa, whose sultan he praised for his generosity and piety. He found a prosperous Muslim city of stone mosques and palaces.",
      whyHere:
        "Kilwa lies near the southern limit that ships could reach and still return north in the same monsoon year. That position made it the entrepot for gold traded up the coast from Sofala.",
      wikipediaSlug: "Kilwa_Kisiwani",
      layer: "trade",
      arrivedBy: "trade",
    },
    {
      id: "battuta-constantinople",
      year: 1332,
      place: "Constantinople, Byzantine Empire",
      coordinates: [28.98, 41.01],
      via: [[43.2, -1.2], [47.36, 2.96], [48.13, 4.49], [50.19, 6.56], [52.2, 10.6], [52.2, 14.6], [43.4, 12], [43.56, 12.05], [43.56, 12.36], [43.36, 12.76], [41.86, 14.26], [40.36, 17.26], [39.81, 17.8], [39, 19.4], [36, 25.9], [36.61, 26.15], [36.61, 33.95], [35.95, 35.25], [35.8, 35.3], [34.63, 35.77], [32.93, 35.77], [31.9, 36.4], [35.1, 42.3], [35.6, 45], [36.47, 45.39], [36.77, 45.39], [37.13, 45.15], [43.55, 45.15], [47.6, 47.2], [33, 46.9], [31.52, 46.23], [28.77, 43.48], [28.48, 43.32], [28, 43.4]],
      title: "A Disputed Visit to Constantinople",
      summary:
        "By his account he travelled from the Golden Horde with a Byzantine princess married to Khan Ozbeg and was received at the imperial court. Historians question the dating and details of this episode, which is hard to fit into his itinerary.",
      whyHere:
        "Constantinople commands the Bosporus, the only sea passage between the Black Sea and the Mediterranean. That position let it keep diplomatic ties with the steppe khanates even as Byzantine power shrank.",
      wikipediaSlug: "Constantinople",
      layer: "borders",
      arrivedBy: "migration",
      keyFigures: ["Ozbeg Khan", "Andronikos III Palaiologos"],
    },
    {
      id: "battuta-delhi",
      year: 1334,
      place: "Delhi, Delhi Sultanate",
      coordinates: [77.21, 28.61],
      via: [[28.4, 43.6], [33, 46.9], [47.6, 47.2], [52.58, 47.23], [53.18, 46.93], [53.83, 46.28], [54.5, 45], [60.6, 42.3], [66.9, 39.6], [67.4, 35.9], [69.2, 34.5], [70.6, 30.8]],
      title: "Judge for Muhammad bin Tughluq",
      summary:
        "After crossing the Hindu Kush, he served the brilliant but volatile sultan Muhammad bin Tughluq as a qadi for about eight years. In 1342 the sultan sent him as envoy to the Yuan emperor of China.",
      whyHere:
        "Delhi stands on the Yamuna where the Aravalli ridge narrows the route between the Indus and Ganges plains. Most armies and caravans from Central Asia came through this gap, so holding it mattered greatly to anyone who wanted to rule northern India.",
      wikipediaSlug: "Muhammad_bin_Tughluq",
      layer: "borders",
      arrivedBy: "migration",
      keyFigures: ["Muhammad bin Tughluq"],
    },
    {
      id: "battuta-maldives",
      year: 1343,
      place: "Male, Maldive Islands",
      coordinates: [73.51, 4.18],
      via: [[77.6, 24.8], [74.6, 22.4], [72.4, 21.0], [73.6, 15.4], [75.5, 11.2]],
      title: "Qadi of the Maldive Islands",
      summary:
        "After the China embassy was wrecked off Calicut, he sailed to the Maldives, married into the ruling elite and served as chief judge. His strict rulings made enemies and he left within a year or so.",
      whyHere:
        "The Maldive atolls lie across the Indian Ocean sea lanes between Arabia, India and Southeast Asia. They exported coir rope and cowrie shells, used as currency as far away as Bengal and West Africa.",
      wikipediaSlug: "Maldives",
      layer: "trade",
      arrivedBy: "trade",
    },
    {
      id: "battuta-quanzhou",
      year: 1345,
      place: "Quanzhou (Zaitun), Yuan China",
      coordinates: [118.59, 24.91],
      via: [[79.9, 4.9], [89, 6.4], [95.2, 6], [95.42, 6.03], [96.63, 5.43], [97.27, 5.43], [97.77, 5.18], [98.6, 4.4], [103.6, 1.1], [107, 6], [111.8, 14.6], [116.6, 21.6]],
      title: "The Great Harbour of Zaitun",
      summary:
        "He describes Zaitun as one of the largest ports in the world, crowded with junks, and its Muslim merchant quarter. Scholars debate how far he travelled in China, as his account of the north is thin and partly confused.",
      whyHere:
        "Quanzhou's sheltered estuary on the Fujian coast lay at the northern end of the monsoon route from India. Under the Yuan it was China's chief port for foreign trade, with a large resident Muslim community.",
      wikipediaSlug: "Quanzhou",
      layer: "trade",
      arrivedBy: "trade",
    },
    {
      id: "battuta-fez",
      year: 1349,
      place: "Fez, Marinid Morocco",
      coordinates: [-4.98, 34.06],
      via: [[116.6, 21.6], [107, 6], [106.61, 5.31], [106.11, 4.81], [104.4, 1.41], [103.86, 1.11], [103.4, 1.26], [101.21, 2.76], [100.51, 3.46], [98.6, 4.4], [97.9, 5.19], [96.69, 5.47], [95.21, 6.12], [93.44, 5.28], [80.51, 5.28], [80, 5], [76.47, 8.77], [76.07, 10.12], [75.5, 11.2], [59.2, 22.4], [59.42, 22.63], [59.32, 23.07], [57.72, 24.72], [57.02, 26.13], [56.6, 26.6], [56.08, 26.97], [55.63, 27.52], [50.02, 30.32], [48.98, 30.32], [48.6, 30], [44.4, 33.3], [36.3, 33.5], [35.67, 32.57], [34.32, 31.22], [32.82, 30.92], [31.2, 30.1], [30.61, 30.71], [30.21, 31.41], [28.41, 31.41], [26, 32.6], [16, 34.4], [9.4, 38], [9.59, 37.25], [8.53, 36.78], [5.98, 36.78], [5.35, 36.51], [4.18, 36.51], [1.11, 34.97], [-1.2, 35]],
      title: "Home to the Marinid Court",
      summary:
        "Returning through a Middle East ravaged by the Black Death, he learned that his mother had died of plague. In Fez he entered the service of Sultan Abu Inan Faris.",
      whyHere:
        "Fez lies in a fertile valley on the corridor between the Atlantic plains and the Mediterranean east, near the Middle Atlas. As the Marinid capital it was the political centre of Morocco and its seat of learning.",
      wikipediaSlug: "Fez,_Morocco",
      layer: "borders",
      arrivedBy: "trade",
      keyFigures: ["Abu Inan Faris"],
    },
    {
      id: "battuta-taghaza",
      year: 1352,
      place: "Taghaza, western Sahara",
      coordinates: [-5.02, 23.6],
      via: [[-4.3, 31.3]],
      title: "Across the Sahara by Way of Taghaza",
      summary:
        "From Sijilmasa he joined a salt caravan south and stopped at Taghaza, where he describes houses and a mosque built of slabs of salt. The crossing to Walata took about two months.",
      whyHere:
        "Taghaza's rock-salt deposits sat in waterless desert midway between the Maghreb and the Sahel. Salt was scarce south of the Sahara and prized there, so caravans braved the route to trade it for West African gold.",
      wikipediaSlug: "Taghaza",
      layer: "trade",
      arrivedBy: "trade",
    },
    {
      id: "battuta-mali",
      year: 1352,
      place: "Capital of Mali, upper Niger (site uncertain)",
      coordinates: [-8.33, 11.37],
      via: [[-7.0, 17.3]],
      title: "At the Court of Mansa Sulayman",
      summary:
        "He spent about eight months at the court of Mansa Sulayman, praising its security and justice while criticizing its customs and the stinginess of its gifts. Back in Morocco by 1354, he dictated the Rihla to the scholar Ibn Juzayy, who completed it in 1355.",
      whyHere:
        "The Mali Empire grew rich on the upper Niger, close to the Bambuk and Bure goldfields, where caravan trade met river transport. The location of its capital is still debated; this point marks the Niani area.",
      wikipediaSlug: "Mali_Empire",
      layer: "borders",
      arrivedBy: "trade",
      keyFigures: ["Mansa Sulayman", "Ibn Juzayy"],
    },
  ],
  story,
};
