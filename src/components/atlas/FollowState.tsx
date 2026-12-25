"use client";

import { Icon } from "@/components/ui/Icon";
import { colorFor } from "@/geo/borderRaster";
import { useT } from "@/i18n/I18nProvider";
import { usePolityNames } from "@/i18n/polityNames";
import { useAtlasStore } from "@/store/useAtlasStore";

export function FollowButton({ name }: { readonly name: string }) {
  const t = useT();
  const active = useAtlasStore((state) => state.followed === name);
  const follow = useAtlasStore((state) => state.follow);
  return (
    <button type="button" aria-pressed={active} onClick={() => follow(name)} className="mt-2 block min-h-10 rounded-[3px] border border-hairline px-4 text-[13.5px] text-ochre-soft transition hover:border-ochre/60">
      {t(active ? "atlas.unfollow" : "atlas.follow")}
    </button>
  );
}

export function FollowedState() {
  const t = useT();
  const followed = useAtlasStore((state) => (state.baseMap === "countries" ? state.followed : null));
  const follow = useAtlasStore((state) => state.follow);
  const nameOf = usePolityNames();
  if (!followed) return null;
  return (
    <div className="mb-2.5 flex wide:ml-[22.25rem]">
      <div className="fade-rise panel pointer-events-auto flex min-h-11 items-center gap-2.5 rounded-[3px] pl-4 text-[14px] text-ink">
        <span aria-hidden className="size-3 rounded-[3px] ring-1 ring-black/40" style={{ background: colorFor(followed) }} />
        {t("atlas.following", { name: nameOf(followed) })}
        <button type="button" onClick={() => follow(null)} aria-label={t("atlas.unfollow")} title={t("atlas.unfollow")} className="icon-button">
          <Icon name="close" className="size-4" />
        </button>
      </div>
    </div>
  );
}
