"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Vector3 } from "three";
import { formatSpan } from "@/data/campaigns/registry";
import type { CatalogEntry } from "@/data/catalog";
import { COVERS, coverUrl } from "@/data/covers";
import { STORY_META } from "@/data/storyMeta";
import { lonLatToVector3 } from "@/geo/sphericalMath";
import { useT } from "@/i18n/I18nProvider";
import { currentCamera } from "@/scene/cameraRef";
import { facingAmount } from "@/scene/markerRegistry";
import { figuresAwake } from "@/scene/reveal";

const GAP = 34;
const SPOTLIGHT_MS = 5200;
const CARD_WIDTH = 236;
const spot = new Vector3();

interface Pin {
  readonly entry: CatalogEntry;
  readonly anchor: Vector3;
}

export function LandingPins({ entries, onOpen }: { readonly entries: readonly CatalogEntry[]; readonly onOpen: (entry: CatalogEntry) => void }) {
  const t = useT();
  const layer = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const [spotlight, setSpotlight] = useState<string | null>(null);
  const held = useRef<string | null>(null);
  const seen = useRef<string[]>([]);
  const pins = useMemo<readonly Pin[]>(
    () =>
      entries.flatMap((entry) => {
        const at = STORY_META[entry.id]?.at;
        return at ? [{ entry, anchor: lonLatToVector3(at[0], at[1]) }] : [];
      }),
    [entries],
  );
  const shown = pins.find((pin) => pin.entry.id === spotlight)?.entry;

  useEffect(() => {
    let frame = 0;
    const place = () => {
      frame = requestAnimationFrame(place);
      const root = layer.current;
      const camera = currentCamera();
      if (!root || !camera) return;
      const { clientWidth: width, clientHeight: height } = root;
      const awake = figuresAwake();
      const taken: (readonly [number, number])[] = [];
      const visible: string[] = [];
      const nodes = root.querySelectorAll<HTMLElement>("[data-pin]");
      pins.forEach(({ entry, anchor }, index) => {
        const node = nodes[index];
        if (!node) return;
        spot.copy(anchor).project(camera);
        const x = ((spot.x + 1) / 2) * width;
        const y = ((1 - spot.y) / 2) * height;
        const free = facingAmount(anchor, camera.position) > 0.42 && x > 24 && x < width - 24 && y > 70 && y < height - 24 && taken.every(([ox, oy]) => Math.hypot(ox - x, oy - y) > GAP);
        if (free) {
          taken.push([x, y]);
          visible.push(entry.id);
        }
        node.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) translate(-50%,-50%)`;
        node.style.opacity = free ? String(awake) : "0";
        node.style.pointerEvents = free ? "auto" : "none";
        if (card.current && entry.id === card.current.dataset.story) {
          const side = x + CARD_WIDTH + 40 > width ? -1 : 1;
          card.current.style.transform = `translate3d(${(side > 0 ? x + 20 : x - CARD_WIDTH - 20).toFixed(1)}px,${Math.min(height - 120, Math.max(80, y - 34)).toFixed(1)}px,0)`;
          card.current.style.opacity = free ? String(awake) : "0";
        }
      });
      seen.current = visible;
    };
    frame = requestAnimationFrame(place);
    const turn = window.setInterval(() => {
      if (held.current || document.hidden || figuresAwake() < 0.9) return;
      setSpotlight((previous) => {
        const order = seen.current;
        return order[(order.indexOf(previous ?? "") + 1) % Math.max(1, order.length)] ?? null;
      });
    }, SPOTLIGHT_MS);
    return () => {
      cancelAnimationFrame(frame);
      window.clearInterval(turn);
    };
  }, [pins]);

  const hold = (id: string | null) => {
    held.current = id;
    if (id) setSpotlight(id);
  };

  return (
    <div ref={layer} className="pointer-events-none absolute inset-0 overflow-hidden max-md:hidden">
      {pins.map(({ entry }) => (
        <button
          key={entry.id}
          type="button"
          data-pin
          tabIndex={-1}
          aria-label={entry.title}
          onClick={() => onOpen(entry)}
          onPointerEnter={() => hold(entry.id)}
          onPointerLeave={() => hold(null)}
          style={{ opacity: 0 }}
          className="group absolute left-0 top-0 grid size-8 place-items-center"
        >
          <span className={`block rounded-full border-2 border-[#20160a] bg-ochre-soft shadow-[0_0_0_2px_rgb(226_197_145/0.55)] transition-all duration-300 group-hover:size-4 ${spotlight === entry.id ? "size-4" : "size-2.5"}`} />
        </button>
      ))}
      {shown ? (
        <div ref={card} data-story={shown.id} className="absolute left-0 top-0" style={{ width: CARD_WIDTH, opacity: 0 }}>
          <div key={shown.id} className="fade-rise panel flex items-center gap-3 p-2">
            <img src={coverUrl(shown.id, true)} alt="" className="h-14 w-[72px] shrink-0 rounded-[2px] object-cover" />
            <span className="min-w-0">
              <span className="block text-balance font-display text-[16.5px] leading-[1.1] text-ink">{shown.title}</span>
              <span className="mt-1 block whitespace-nowrap text-[12px] tabular-nums text-ochre-soft">{formatSpan(shown.startYear, shown.endYear)}</span>
              <span className="sr-only">{t("landing.meta", { steps: COVERS[shown.id]?.steps ?? 0, minutes: COVERS[shown.id]?.minutes ?? 0 })}</span>
            </span>
          </div>
        </div>
      ) : null}
    </div>
  );
}
