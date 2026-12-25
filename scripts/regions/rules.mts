export interface Province {
  readonly admin: string;
  readonly name: string;
  readonly area: string;
  readonly lon: number;
  readonly lat: number;
}

type Test = (province: Province) => boolean;

const named = (names: string): Test => {
  const set = new Set(names.split("|"));
  return ({ name }) => set.has(name);
};
const area = (names: string): Test => {
  const set = new Set(names.split("|"));
  return (province) => set.has(province.area);
};
const any: Test = () => true;

export const COUNTRY_RULES: Readonly<Record<string, readonly (readonly [region: string, test: Test])[]>> = {
  Spain: [
    ["es-granada", named("Granada|Málaga|Almería")],
    ["es-south", named("Sevilla|Córdoba|Jaén|Cádiz|Huelva|Badajoz|Ciudad Real|Murcia|Albacete|Cáceres|Toledo|Cuenca")],
    ["es-east", named("Valencia|Alicante|Castellón|Zaragoza|Teruel|Tarragona|Lérida|Huesca|Baleares|Guadalajara")],
    ["es-basque", named("Bizkaia|Gipuzkoa|Álava|Navarra")],
  ],
  Portugal: [["pt-south", ({ lat, lon }) => lat < 39.4 && lon > -12]],
  France: [
    ["fr-brittany", area("Bretagne")],
    ["fr-alsace", named("Bas-Rhin|Haute-Rhin|Haut-Rhin|Moselle")],
    ["fr-south", ({ area: region, lat, lon }) => lon > -5 && lon < 10 && lat > 41 && lat < 45.3 && region !== "Auvergne-Rhône-Alpes"],
  ],
  "United Kingdom": [
    ["uk-wales", area("East Wales|West Wales and the Valleys")],
    ["uk-ulster", area("Northern Ireland")],
    ["uk-highlands", area("Highlands and Islands")],
    ["uk-lowlands", area("Eastern|South Western|North Eastern")],
  ],
  Germany: [
    ["de-south", named("Bayern|Nordrhein-Westfalen|Rheinland-Pfalz|Saarland")],
    ["de-southwest", named("Baden-Württemberg|Hessen")],
    ["de-east", named("Berlin|Brandenburg|Mecklenburg-Vorpommern|Sachsen|Sachsen-Anhalt|Thüringen")],
  ],
  Switzerland: [["ch-west", named("Genève|Vaud|Neuchâtel|Jura|Fribourg|Valais")]],
  Belgium: [["be-wallonia", area("Walloon")]],
  Italy: [
    ["it-sicily", area("Sicily")],
    ["it-sardinia", area("Sardegna")],
    ["it-south", area("Apulia|Calabria|Basilicata|Campania|Molise")],
    ["it-tyrol", ({ name }) => /^(Bozen|Bolzano|Südtirol)/.test(name)],
    ["it-north", area("Lombardia|Piemonte|Veneto|Emilia-Romagna|Liguria|Friuli-Venezia Giulia|Trentino-Alto Adige|Valle d'Aosta")],
  ],
  Ukraine: [
    ["ua-crimea", named("Crimea|Sevastopol")],
    ["ua-west", named("L'viv|Ivano-Frankivs'k|Ternopil'|Volyn|Rivne|Transcarpathia|Chernivtsi")],
    ["ua-south", named("Odessa|Mykolayiv|Kherson|Zaporizhzhya|Donets'k|Dnipropetrovs'k|Luhans'k|Kirovohrad")],
  ],
  Romania: [["ro-transylvania", ({ lat, lon }) => lon < 25.9 && lat > 45.55 && !(lon > 25.6 && lat > 47.2)]],
  Russia: [
    ["ua-crimea", named("Crimea|Sevastopol")],
    ["ru-volga", named("Tatarstan|Bashkortostan")],
    ["ru-finnic", named("Chuvash|Mariy-El|Mordovia|Udmurt|Komi|Karelia|Perm'|Kirov|Murmansk|Arkhangel'sk|Vologda")],
    ["ru-caucasus", named("Dagestan|Chechnya|Ingush|Kabardin-Balkar|Karachay-Cherkess|North Ossetia|Adygey")],
    ["ru-kalmyk", named("Kalmyk")],
    ["ru-steppe", named("Astrakhan'|Volgograd|Saratov|Rostov|Krasnodar|Stavropol'|Samara|Orenburg|Voronezh|Belgorod")],
    ["ru-arctic", named("Nenets|Yamal-Nenets|Khanty-Mansiy")],
    ["ru-ural", named("Sverdlovsk|Chelyabinsk|Kurgan|Tyumen'|Omsk|Tomsk|Novosibirsk")],
    ["ru-yakutia", named("Sakha (Yakutia)")],
    ["ru-buryatia", named("Buryat|Chita")],
    ["ru-tuva", named("Tuva|Gorno-Altay|Khakass|Altay|Kemerovo")],
    ["ru-farnortheast", named("Chukchi Autonomous Okrug|Kamchatka|Maga Buryatdan")],
    ["ru-siberia", named("Krasnoyarsk|Irkutsk|Amur|Khabarovsk|Primor'ye|Sakhalin|Yevrey")],
    ["ru-northcore", named("Novgorod|Pskov|Leningrad|City of St. Petersburg|Tver'|Yaroslavl'|Kostroma|Ivanovo|Vladimir|Nizhegorod")],
  ],
  Turkey: [
    ["tr-pontus", ({ lon, lat }) => lon > 37.2 && lat > 40.35],
    ["tr-east", ({ lon }) => lon > 38.4],
    ["tr-west", ({ lon }) => lon < 30.6],
    ["tr-centre", any],
  ],
  Iraq: [
    ["iq-kurdistan", named("Arbil|As-Sulaymaniyah|Dihok|At-Ta'mim")],
    ["iq-south", named("Al-Basrah|Al-Muthannia|Al-Qādisiyyah|An-Najaf|Babil|Dhi-Qar|Karbala'|Maysan|Wasit")],
    ["iq-centre", any],
  ],
  Iran: [
    ["ir-azerbaijan", named("Ardebil|East Azarbaijan|West Azarbaijan|Zanjan")],
    ["ir-kurdistan", named("Kordestan|Kermanshah")],
    ["ir-khuzestan", named("Khuzestan")],
    ["ir-east", named("Sistan and Baluchestan")],
  ],
  "Saudi Arabia": [
    ["sa-hejaz", named("Makkah|Al Madinah|Tabuk|Al Bahah")],
    ["sa-east", named("Ash Sharqiyah")],
  ],
  India: [
    ["in-kashmir", named("Jammu and Kashmir")],
    ["in-ladakh", named("Ladakh|Sikkim")],
    ["in-punjab", named("Punjab|Haryana|Chandigarh|Himachal Pradesh")],
    ["in-ganges", named("Uttar Pradesh|Bihar|Delhi|Uttarakhand")],
    ["in-bengal", named("West Bengal|Tripura")],
    ["in-south", named("Tamil Nadu|Kerala|Puducherry|Lakshadweep")],
    ["in-deccan", named("Karnataka|Telangana|Andhra Pradesh")],
    ["in-northeast", named("Nagaland|Mizoram|Meghalaya|Arunachal Pradesh|Manipur")],
    ["in-assam", named("Assam")],
  ],
  "Sri Lanka": [["lk-north", ({ lat }) => lat > 8.65]],
  Pakistan: [["pk-baluchistan", named("Baluchistan")]],
  China: [
    ["cn-xinjiang", named("Xinjiang")],
    ["cn-tibet", named("Xizang|Qinghai")],
    ["cn-mongolia", named("Inner Mongol")],
    ["cn-manchuria", named("Heilongjiang|Jilin|Liaoning")],
    ["cn-southwest", named("Yunnan|Guizhou|Guangxi")],
    ["cn-south", named("Guangdong|Fujian|Hainan|Jiangxi|Hunan|Zhejiang")],
    ["cn-northwest", named("Gansu|Ningxia")],
  ],
  Myanmar: [["mm-hills", named("Shan|Kachin|Chin|Kayah|Kayin")]],
  Vietnam: [
    ["vn-mekong", area("đồng bằng sông Cửu Long|Đông Nam Bộ")],
    ["vn-champa", ({ lat }) => lat > 11 && lat < 17.2],
  ],
  Thailand: [["th-south", ({ lat }) => lat < 8.9]],
  Indonesia: [
    ["id-java", named("Banten|Jakarta Raya|Jawa Barat|Jawa Tengah|Jawa Timur|Yogyakarta")],
    ["id-bali", named("Bali")],
    ["id-sumatra", named("Aceh|Bangka-Belitung|Bengkulu|Jambi|Kepulauan Riau|Lampung|Riau|Sumatera Barat|Sumatera Selatan|Sumatera Utara")],
    ["id-borneo", ({ name }) => name.startsWith("Kalimantan")],
    ["id-east", named("Maluku|Maluku Utara|Nusa Tenggara Timur|Sulawesi Utara|Sulawesi Tengah")],
    ["id-papua", named("Papua|Papua Barat")],
  ],
  Philippines: [["ph-mindanao", area("Autonomous Region in Muslim Mindanao (ARMM)|Zamboanga Peninsula (Region IX)|SOCCSKSARGEN (Region XII)")]],
  Algeria: [
    ["dz-sahara", ({ lat }) => lat < 33.6],
    ["dz-kabylia", named("Tizi Ouzou|Béjaïa|Batna|Khenchela|Bouira|Jijel")],
  ],
  Morocco: [["ma-atlas", named("Souss - Massa - Draâ|Tadla - Azilal|Marrakech - Tensift - Al Haouz|Taza - Al Hoceima - Taounate|Meknès - Tafilalet|Guelmim - Es-Semara")]],
  Libya: [
    ["ly-cyrenaica", named("Benghazi|Al Jabal al Akhdar|Al Marj|Al Qubbah|Al Butnan|Ajdabiya")],
    ["ly-fezzan", ({ lat }) => lat < 30.4],
  ],
  Mali: [
    ["ml-sahara", named("Kidal|Gao|Timbuktu")],
    ["ml-south", any],
  ],
  Niger: [["ne-air", named("Agadez")]],
  Nigeria: [
    ["ng-north", named("Sokoto|Kebbi|Zamfara|Katsina|Kano|Jigawa|Yobe|Borno|Bauchi|Gombe|Kaduna|Niger|Adamawa")],
    ["ng-belt", named("Benue|Plateau|Kogi|Nassarawa|Taraba|Federal Capital Territory")],
    ["ng-southwest", named("Oyo|Osun|Ogun|Ondo|Ekiti|Lagos|Kwara")],
    ["ng-southeast", any],
  ],
  Ghana: [["gh-north", named("Northern|Upper East|Upper West")]],
  "Ivory Coast": [["ci-north", named("Savanes|Denguélé|Bafing|Worodougou|Zanzan|Vallée du Bandama")]],
  Cameroon: [["cm-north", named("Extrême-Nord|Nord|Adamaoua")]],
  Ethiopia: [
    ["et-north", named("Tigray|Amhara")],
    ["et-east", named("Afar|Somali|Dire Dawa|Harari People")],
    ["et-oromia", any],
  ],
  "United Republic of Tanzania": [["tz-coast", ({ lon, lat }) => lon > 38.3 || (lon > 37.9 && lat > -7)]],
  Kenya: [
    ["ke-coast", ({ lon, lat }) => lon > 38.4 && lat < -1.5],
    ["ke-north", ({ lon, lat }) => lon > 38.4 && lat >= -1.5],
  ],
  "South Africa": [
    ["za-west", named("Western Cape|Northern Cape")],
    ["za-east", any],
  ],
  Canada: [
    ["ca-quebec", named("Québec")],
    ["ca-north", named("Nunavut|Northwest Territories|Yukon")],
    ["ca-prairies", named("Alberta|Saskatchewan|Manitoba|British Columbia")],
    ["ca-east", any],
  ],
  "United States of America": [
    ["us-alaska", named("Alaska")],
    ["us-hawaii", named("Hawaii")],
    ["us-louisiana", named("Louisiana")],
    ["us-southwest", named("New Mexico|Arizona|Texas")],
    ["us-pacific", named("California|Oregon|Washington")],
    ["us-plains", named("Montana|Wyoming|Colorado|Utah|Nevada|Idaho|North Dakota|South Dakota|Nebraska|Kansas|Oklahoma")],
    ["us-midwest", named("Ohio|Indiana|Illinois|Michigan|Wisconsin|Minnesota|Iowa|Missouri|Kentucky|Tennessee|West Virginia")],
    ["us-southeast", named("Georgia|Alabama|Mississippi|Florida|Arkansas")],
    ["us-east", any],
  ],
  Mexico: [
    ["mx-maya", named("Yucatán|Campeche|Quintana Roo|Chiapas|Tabasco")],
    ["mx-south", named("Oaxaca|Guerrero")],
    ["mx-north", named("Baja California|Baja California Sur|Chihuahua|Coahuila|Durango|Nuevo León|Sinaloa|Sonora|Tamaulipas|Zacatecas")],
  ],
  Brazil: [
    ["br-amazon", named("Acre|Amapá|Amazonas|Pará|Rondônia|Roraima|Mato Grosso|Tocantins")],
    ["br-coast", named("Alagoas|Bahia|Ceará|Espírito Santo|Maranhão|Paraíba|Pernambuco|Rio Grande do Norte|Rio de Janeiro|Sergipe|São Paulo|Minas Gerais|Piauí")],
  ],
  Peru: [
    ["pe-amazon", named("Loreto|Ucayali|Madre de Dios|San Martín|Amazonas")],
    ["pe-andes", named("Apurímac|Ayacucho|Cajamarca|Cusco|Huancavelica|Huánuco|Junín|Pasco|Puno|Áncash|Arequipa")],
  ],
  Bolivia: [["bo-altiplano", named("La Paz|Oruro|Potosí|Cochabamba|Chuquisaca")]],
  Argentina: [
    ["ar-south", named("Chubut|Neuquén|Río Negro|Santa Cruz|Tierra del Fuego|La Pampa")],
    ["ar-chaco", named("Chaco|Formosa|Santiago del Estero")],
  ],
  Chile: [["cl-south", named("La Araucanía|Los Ríos|Los Lagos|Aisén del General Carlos Ibáñez del Campo|Magallanes y Antártica Chilena")]],
  Australia: [["au-north", named("Northern Territory|Western Australia|Queensland")]],
  "Bosnia and Herzegovina": [["ba-bosnia", any]],
};
