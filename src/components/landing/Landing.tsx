"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { LanguageSwitch } from "@/components/hud/LanguageSwitch";
import { Logo } from "@/components/hud/Logo";
import { LandingPins } from "@/components/landing/LandingPins";
import { ReadingPaths } from "@/components/landing/ReadingPaths";
import { StoryCard } from "@/components/landing/StoryCard";
import { openStory, resumeStory } from "@/components/landing/openStory";
import { readProgress } from "@/components/story/progress";
import { Icon } from "@/components/ui/Icon";
import { useFocusTrap } from "@/components/useFocusTrap";
import { CATALOG, type CatalogEntry, localizedEntry } from "@/data/catalog";
import { COVERS } from "@/data/covers";
import { FEATURED_STORIES, STORY_META, eraOfStory } from "@/data/storyMeta";
import { useLocale, useT } from "@/i18n/I18nProvider";
import { useAtlasStore } from "@/store/useAtlasStore";
import { useChronosStore } from "@/store/useChronosStore";
import type { LonLat } from "@/types/chronicle";
import { ERAS } from "@/types/story";

const ERA_KEYS = { antiquity: "era.antiquity", "middle-ages": "era.middleAges", "early-modern": "era.earlyModern", modern: "era.modern" } as const;
const HOME: LonLat = [28, 24];
const WHOLE_GLOBE = 90;
const PREVIEW_DELAY_MS = 140;
const DAY_MS = 86_400_000;
const PICKS = 3;

const NOTHING: Readonly<Record<string, number>> = {};
let saved: Readonly<Record<string, number>> | null = null;

const subscribeNever = () => () => {
  saved = null;
};
const savedProgress = () => (saved ??= readProgress());
const noProgress = () => NOTHING;

function look(at: LonLat, id: string): void {
  useChronosStore.getState().requestCamera({ id, year: 0, title: "", caption: "", target: at, altitude: 2.75, tilt: 0, extent: WHOLE_GLOBE });
}

function unfinished(progress: Readonly<Record<string, number>>, id: string): number {
  const step = progress[id] ?? 0;
  return step > 0 && step < (COVERS[id]?.steps ?? 0) - 1 ? step : 0;
}

export function Landing({ greeting }: { readonly greeting: boolean }) {
  const open = useAtlasStore((state) => state.landingOpen);
  if (!open && !greeting) return null;
  return <LandingPage />;
}

function LandingPage() {
  const t = useT();
  const locale = useLocale();
  const root = useRef<HTMLDivElement>(null);
  const stories = useRef<HTMLElement>(null);
  const timer = useRef(0);
  const [today] = useState(() => Math.floor(Date.now() / DAY_MS));
  const progress = useSyncExternalStore(subscribeNever, savedProgress, noProgress);
  const paletteOpen = useChronosStore((state) => state.paletteOpen);
  const catalog = useMemo(() => CATALOG.map((entry) => localizedEntry(entry, locale)), [locale]);
  const featured = FEATURED_STORIES.flatMap((id) => catalog.filter((entry) => entry.id === id));
  const started = catalog.filter((entry) => unfinished(progress, entry.id) > 0).slice(0, 3);
  const others = catalog.filter((entry) => !featured.includes(entry));
  const daily = Array.from({ length: PICKS }, (_, pick) => others[(today * PICKS + pick) % others.length]).filter((entry) => entry !== undefined);
  useFocusTrap(root, !paletteOpen);

  useEffect(() => {
    look(HOME, "landing");
    return () => window.clearTimeout(timer.current);
  }, []);

  const preview = (entry: CatalogEntry) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => look(STORY_META[entry.id]?.at ?? HOME, `preview-${entry.id}`), PREVIEW_DELAY_MS);
  };
  const enter = (entry: CatalogEntry) => {
    window.clearTimeout(timer.current);
    void openStory(entry.id);
  };
  const enterAtlas = () => {
    const store = useChronosStore.getState();
    useAtlasStore.setState({ landingOpen: false, introOpen: false });
    store.setMode("atlas");
    look(HOME, "atlas-home");
  };
  const opening = started[0] ?? featured[today % Math.max(1, featured.length)];
  const resumeAt = opening ? unfinished(progress, opening.id) : 0;
  const card = (entry: CatalogEntry, large = false) => <StoryCard key={entry.id} entry={entry} large={large} saved={unfinished(progress, entry.id)} onOpen={enter} onPreview={preview} />;

  return (
    <div ref={root} role="dialog" aria-modal="true" aria-label={t("landing.aria")} className="pointer-events-auto absolute inset-0 z-40 overflow-y-auto outline-none overscroll-contain">
      <div aria-hidden className="pointer-events-none fixed inset-0 bg-gradient-to-t from-abyss via-abyss/60 via-35% to-transparent wide:bg-[linear-gradient(90deg,rgb(11_10_8/0.82),rgb(11_10_8/0.35)_36%,transparent_50%)]" />
      <header className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-5 py-4 wide:px-12 wide:py-7 short:py-3">
        <Logo />
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => useChronosStore.getState().setPaletteOpen(true)} className="icon-button bg-abyss/55" aria-label={t("palette.dialog")} title={t("palette.dialog")}>
            <Icon name="search" />
          </button>
          <LanguageSwitch />
        </div>
      </header>

      <section className="relative flex min-h-dvh flex-col justify-end px-5 pb-8 wide:justify-center wide:px-12 wide:pb-0 short:pt-14">
        <LandingPins entries={[...featured, ...others]} onOpen={enter} />
        <div className="cascade pointer-events-none relative max-w-[42vw] narrow:max-w-none short:max-w-[38vw]">
          <h1 className="text-balance font-display text-[50px] font-medium leading-[0.94] tracking-[-0.025em] text-ink wide:text-[clamp(64px,7.4vw,128px)] short:text-[38px]">{t("landing.headline")}</h1>
          <p className="mt-5 max-w-[31rem] text-pretty font-serif text-[18px] leading-[1.45] text-ink/90 wide:mt-7 wide:text-[21px] short:mt-3 short:text-[15.5px]">{t("landing.lede")}</p>
          {opening ? (
            <div className="pointer-events-auto mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 wide:mt-9 short:mt-4">
              <button type="button" className="button-primary" onClick={() => (resumeAt > 0 ? void resumeStory(opening.id, resumeAt) : enter(opening))}>
                {t(resumeAt > 0 ? "landing.cta.resume" : "landing.cta.begin")}
                <Icon name="next" className="size-4" />
              </button>
              <span className="text-[14px] leading-snug text-ink-muted short:hidden">
                <span className="block font-display text-[17px] text-ink">{opening.title}</span>
                {resumeAt > 0
                  ? t("landing.progress", { step: resumeAt + 1, total: COVERS[opening.id]?.steps ?? 0 })
                  : t("landing.meta", { steps: COVERS[opening.id]?.steps ?? 0, minutes: COVERS[opening.id]?.minutes ?? 0 })}
              </span>
            </div>
          ) : null}
          <div className="pointer-events-auto mt-6 flex flex-wrap gap-x-7 short:mt-1 text-[15px]">
            <button type="button" className="min-h-11 text-ochre-soft underline-offset-4 hover:underline" onClick={() => stories.current?.scrollIntoView({ behavior: "smooth", block: "start" })}>
              {t("landing.cta.stories", { count: catalog.length })}
            </button>
            <button type="button" className="min-h-11 text-ochre-soft underline-offset-4 hover:underline" onClick={enterAtlas}>
              {t("landing.cta.atlas")}
            </button>
          </div>
        </div>
      </section>

      <main ref={stories} className="relative scroll-mt-0 bg-gradient-to-b from-transparent to-abyss/92 to-[320px] px-5 pb-[max(4rem,env(safe-area-inset-bottom))] pt-16 wide:px-12">
        <div className="mx-auto max-w-[1400px] space-y-14 pt-2">
          {started.length > 0 ? (
            <section>
              <h2 className="mb-4 font-display text-[24px] text-ink">{t("landing.resume")}</h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{started.map((entry) => card(entry, true))}</div>
            </section>
          ) : null}
          <section>
            <h2 className="mb-4 font-display text-[24px] text-ink">{t("landing.featured")}</h2>
            <div className="grid gap-4 lg:grid-cols-3">{featured.map((entry) => card(entry, true))}</div>
          </section>
          <section>
            <h2 className="mb-4 font-display text-[24px] text-ink">{t("landing.daily")}</h2>
            <div className="grid gap-4 lg:grid-cols-3">{daily.map((entry) => card(entry, true))}</div>
          </section>
          <ReadingPaths catalog={catalog} onOpen={enter} onPreview={preview} />
          {ERAS.map((era) => (
            <section key={era} aria-label={t(ERA_KEYS[era])}>
              <h2 className="mb-4 font-display text-[24px] text-ink">{t(ERA_KEYS[era])}</h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {catalog
                  .filter((entry) => eraOfStory(entry.id, entry.startYear, entry.endYear) === era)
                  .sort((a, b) => a.startYear - b.startYear)
                  .map((entry) => card(entry))}
              </div>
            </section>
          ))}
          <footer className="border-t border-hairline pt-6 text-[14px] text-ink-muted">
            <Link href={`/${locale}/about`} className="underline-offset-4 hover:text-ink hover:underline">
              {t("about.open")}
            </Link>
          </footer>
        </div>
      </main>
    </div>
  );
}
