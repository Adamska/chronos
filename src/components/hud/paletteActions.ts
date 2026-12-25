import { pushRecent } from "@/components/hud/recent";
import type { PaletteItem } from "@/components/hud/usePaletteResults";
import { presentStory } from "@/components/landing/openStory";
import { loadChronicle } from "@/data/catalog";
import { useAtlasStore } from "@/store/useAtlasStore";
import { useChronosStore } from "@/store/useChronosStore";

const PLACE_ALTITUDE = 0.5;

export function activate(item: PaletteItem | undefined): void {
  if (!item) return;
  const store = useChronosStore.getState();
  if (item.kind === "year") {
    useAtlasStore.setState({ landingOpen: false, introOpen: false });
    store.setMode("atlas");
    store.setYear(item.year);
    store.setPaletteOpen(false);
    return;
  }
  if (item.kind === "place") {
    useAtlasStore.setState({ landingOpen: false, introOpen: false });
    store.setMode("atlas");
    store.requestCamera({ id: `place-${item.id}`, year: store.year, title: item.title, caption: "", target: item.at, altitude: PLACE_ALTITUDE, tilt: 20 });
    useAtlasStore.getState().queryPlace(item.at);
    store.setPaletteOpen(false);
    return;
  }
  void loadChronicle(item.entry.id).then((campaign) => {
    if (!campaign) return;
    pushRecent(campaign.id);
    if (item.kind === "chronicle") {
      presentStory(campaign);
      store.setPaletteOpen(false);
      return;
    }
    useAtlasStore.setState({ landingOpen: false, introOpen: false });
    store.loadCampaign(campaign);
    if (item.kind === "event") {
      const steps = campaign.story?.steps ?? [];
      const index = steps.findIndex((step) => step.events.includes(item.event.id));
      if (index >= 0) store.goToStep(index);
      store.select({ kind: "event", id: item.event.id });
    } else if (item.kind === "figure") {
      const steps = campaign.story?.steps ?? [];
      const index = steps.findIndex((step) => step.figures.includes(item.figure.id));
      if (index >= 0) store.goToStep(index);
      store.showFigure(item.figure.id);
    }
  });
}
