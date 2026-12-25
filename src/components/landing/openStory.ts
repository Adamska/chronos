import { pushRecent } from "@/components/hud/recent";
import { loadChronicle } from "@/data/catalog";
import { storyOf } from "@/data/story";
import { useAtlasStore } from "@/store/useAtlasStore";
import { useChronosStore } from "@/store/useChronosStore";
import type { ChronicleCampaign } from "@/types/chronicle";

const APPROACH_ALTITUDE = 1.9;

export function presentStory(campaign: ChronicleCampaign): void {
  const first = storyOf(campaign).steps[0];
  useAtlasStore.setState({ landingOpen: false, introOpen: true, place: null, worldEventId: null });
  const store = useChronosStore.getState();
  store.loadCampaign(campaign);
  if (first) {
    store.requestCamera({ id: `intro-${campaign.id}`, year: first.year, title: campaign.title, caption: "", target: first.target, altitude: APPROACH_ALTITUDE, tilt: 6 });
  }
}

export async function openStory(id: string): Promise<void> {
  const campaign = await loadChronicle(id);
  if (!campaign) return;
  pushRecent(campaign.id);
  presentStory(campaign);
}

export function beginStory(options: { readonly step?: number; readonly play?: boolean } = {}): void {
  useAtlasStore.getState().setIntroOpen(false);
  const store = useChronosStore.getState();
  store.goToStep(options.step ?? 0);
  if (options.play) store.setPlaying(true);
}

export async function resumeStory(id: string, step: number): Promise<void> {
  const campaign = await loadChronicle(id);
  if (!campaign) return;
  pushRecent(campaign.id);
  useChronosStore.getState().loadCampaign(campaign);
  useAtlasStore.setState({ landingOpen: false, introOpen: false, place: null, worldEventId: null });
  useChronosStore.getState().goToStep(step);
}
