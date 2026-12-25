"use client";

import type { CatalogEntry } from "@/data/catalog";
import { COVERS, coverUrl } from "@/data/covers";
import { READING_PATHS, type ReadingPath } from "@/data/readingPaths";
import { useLocale, useT } from "@/i18n/I18nProvider";

interface ReadingPathsProps {
  readonly catalog: readonly CatalogEntry[];
  readonly onOpen: (entry: CatalogEntry) => void;
  readonly onPreview: (entry: CatalogEntry) => void;
}

function Path({ path, catalog, onOpen, onPreview }: ReadingPathsProps & { readonly path: ReadingPath }) {
  const t = useT();
  const locale = useLocale();
  const stories = path.stories.flatMap((id) => catalog.filter((entry) => entry.id === id));
  const minutes = stories.reduce((sum, entry) => sum + (COVERS[entry.id]?.minutes ?? 0), 0);
  return (
    <article className="rounded-[4px] border border-hairline bg-panel/70 p-5 wide:p-6">
      <h3 className="text-balance font-display text-[25px] font-medium leading-tight text-ink">{path.title[locale]}</h3>
      <p className="mt-1.5 text-[15px] leading-snug text-ink-muted">{path.pitch[locale]}</p>
      <ol className="mt-4">
        {stories.map((entry, index) => (
          <li key={entry.id}>
            <button type="button" onClick={() => onOpen(entry)} onPointerEnter={() => onPreview(entry)} onFocus={() => onPreview(entry)} className="group -mx-2 flex w-[calc(100%+1rem)] items-center gap-4 rounded-[3px] p-2 text-left transition hover:bg-ink/5">
              <span className="w-5 shrink-0 text-center font-display text-[22px] italic text-ochre-soft">{index + 1}</span>
              <img src={coverUrl(entry.id, true)} alt="" loading="lazy" decoding="async" className="h-12 w-[72px] shrink-0 rounded-[2px] object-cover" />
              <span className="font-display text-[17px] leading-tight text-ink group-hover:text-ochre-soft">{entry.title}</span>
            </button>
          </li>
        ))}
      </ol>
      <p className="mt-3 text-[13px] text-ink-muted">{t("landing.paths.time", { minutes })}</p>
    </article>
  );
}

export function ReadingPaths(props: ReadingPathsProps) {
  const t = useT();
  return (
    <section>
      <h2 className="mb-4 font-display text-[24px] text-ink">{t("landing.paths")}</h2>
      <div className="grid gap-4 wide:grid-cols-2">
        {READING_PATHS.map((path) => (
          <Path key={path.id} path={path} {...props} />
        ))}
      </div>
    </section>
  );
}
