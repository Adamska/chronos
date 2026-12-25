import { ageOfSailCampaign } from "@/data/campaigns/ageOfSail";
import { americanIndependencesCampaign } from "@/data/campaigns/americanIndependences";
import { americanWestCampaign } from "@/data/campaigns/americanWest";
import { americasBefore1492Campaign } from "@/data/campaigns/americasBefore1492";
import { ancientEgyptCampaign } from "@/data/campaigns/ancientEgypt";
import { aztecsIncasCampaign } from "@/data/campaigns/aztecsIncas";
import { bantuExpansionCampaign } from "@/data/campaigns/bantuExpansion";
import { buddhismCampaign } from "@/data/campaigns/buddhism";
import { byzantiumCampaign } from "@/data/campaigns/byzantium";
import { coldWarCampaign } from "@/data/campaigns/coldWar";
import { columbianExchangeCampaign } from "@/data/campaigns/columbianExchange";
import { crusadesCampaign } from "@/data/campaigns/crusades";
import { decolonizationCampaign } from "@/data/campaigns/decolonization";
import { ethiopiaCampaign } from "@/data/campaigns/ethiopia";
import { fallOfRomeCampaign } from "@/data/campaigns/fallOfRome";
import { franceEnglandCampaign } from "@/data/campaigns/franceEngland";
import { greeceAlexanderCampaign } from "@/data/campaigns/greeceAlexander";
import { imperialChinaCampaign } from "@/data/campaigns/imperialChina";
import { indiaEmpiresCampaign } from "@/data/campaigns/indiaEmpires";
import { indianOceanWorldCampaign } from "@/data/campaigns/indianOceanWorld";
import { industrialRevolutionCampaign } from "@/data/campaigns/industrialRevolution";
import { islamicGoldenAgeCampaign } from "@/data/campaigns/islamicGoldenAge";
import { japanCampaign } from "@/data/campaigns/japan";
import { koreaCampaign } from "@/data/campaigns/korea";
import { mesopotamiaCampaign } from "@/data/campaigns/mesopotamia";
import { mongolEmpireCampaign } from "@/data/campaigns/mongolEmpire";
import { ottomanEmpireCampaign } from "@/data/campaigns/ottomanEmpire";
import { persianEmpireCampaign } from "@/data/campaigns/persianEmpire";
import { phoeniciansCarthageCampaign } from "@/data/campaigns/phoeniciansCarthage";
import { polynesianVoyagingCampaign } from "@/data/campaigns/polynesianVoyaging";
import { qingChinaCampaign } from "@/data/campaigns/qingChina";
import { renaissanceReformationsCampaign } from "@/data/campaigns/renaissanceReformations";
import { revolutionNapoleonCampaign } from "@/data/campaigns/revolutionNapoleon";
import { romanEmpireCampaign } from "@/data/campaigns/romanEmpire";
import { russiaCampaign } from "@/data/campaigns/russia";
import { scrambleAfricaCampaign } from "@/data/campaigns/scrambleAfrica";
import { silkRoadCampaign } from "@/data/campaigns/silkRoad";
import { slaveTradesCampaign } from "@/data/campaigns/slaveTrades";
import { southeastAsiaCampaign } from "@/data/campaigns/southeastAsia";
import { spaceRaceCampaign } from "@/data/campaigns/spaceRace";
import { vikingsCampaign } from "@/data/campaigns/vikings";
import { westAfricanEmpiresCampaign } from "@/data/campaigns/westAfricanEmpires";
import { worldWarOneCampaign } from "@/data/campaigns/worldWarOne";
import { worldWarTwoCampaign } from "@/data/campaigns/worldWarTwo";
import { sortCampaignEvents } from "@/data/campaigns/registry";
import type { ChronicleCampaign } from "@/types/chronicle";

export const CAMPAIGNS: readonly ChronicleCampaign[] = [
  romanEmpireCampaign,
  ancientEgyptCampaign,
  franceEnglandCampaign,
  revolutionNapoleonCampaign,
  mesopotamiaCampaign,
  greeceAlexanderCampaign,
  persianEmpireCampaign,
  imperialChinaCampaign,
  vikingsCampaign,
  crusadesCampaign,
  westAfricanEmpiresCampaign,
  ottomanEmpireCampaign,
  aztecsIncasCampaign,
  worldWarOneCampaign,
  worldWarTwoCampaign,
  decolonizationCampaign,
  silkRoadCampaign,
  islamicGoldenAgeCampaign,
  ageOfSailCampaign,
  fallOfRomeCampaign,
  industrialRevolutionCampaign,
  spaceRaceCampaign,
  mongolEmpireCampaign,
  bantuExpansionCampaign,
  polynesianVoyagingCampaign,
  columbianExchangeCampaign,
  indianOceanWorldCampaign,
  indiaEmpiresCampaign,
  southeastAsiaCampaign,
  byzantiumCampaign,
  americasBefore1492Campaign,
  japanCampaign,
  renaissanceReformationsCampaign,
  slaveTradesCampaign,
  coldWarCampaign,
  phoeniciansCarthageCampaign,
  buddhismCampaign,
  ethiopiaCampaign,
  koreaCampaign,
  russiaCampaign,
  qingChinaCampaign,
  americanIndependencesCampaign,
  americanWestCampaign,
  scrambleAfricaCampaign,
].map(sortCampaignEvents);

export const DEFAULT_CAMPAIGN: ChronicleCampaign = CAMPAIGNS[0] ?? sortCampaignEvents(romanEmpireCampaign);

export function findCampaign(id: string): ChronicleCampaign | undefined {
  return CAMPAIGNS.find((campaign) => campaign.id === id);
}
