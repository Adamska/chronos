"use client";

import { BOOKS } from "@/data/books";
import { ENDINGS } from "@/data/endings";
import type { Line } from "@/data/endings/types";
import { STORY_META } from "@/data/storyMeta";
import { useLocale, useT } from "@/i18n/I18nProvider";

function Column({ title, lines }: { readonly title: string; readonly lines: readonly Line[] }) {
  const locale = useLocale();
  return (
    <div className="flex-1">
      <h4 className="text-[13px] font-semibold text-ochre-soft">{title}</h4>
      <ul className="mt-1.5 space-y-2">
        {lines.map((line) => (
          <li key={line.en} className="border-l border-ochre/45 pl-3 text-[14.5px] leading-snug text-ink/90">
            {line[locale]}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function StoryAnswer({ id }: { readonly id: string }) {
  const t = useT();
  const locale = useLocale();
  const ending = ENDINGS[id];
  const books = BOOKS[id]?.[locale];
  const question = STORY_META[id]?.question[locale];
  if (!ending) return null;
  return (
    <div className="space-y-5 border-t border-hairline pt-4">
      <section>
        <p className="text-balance font-display text-[21px] italic leading-tight text-ochre-soft">{question}</p>
        <h3 className="sr-only">{t("ending.answer")}</h3>
        <ol className="mt-3 space-y-2.5">
          {ending.answer.map((line, index) => (
            <li key={line.en} className="grid grid-cols-[1.5rem_1fr] font-serif text-[16.5px] leading-[1.5] text-ink">
              <span aria-hidden className="font-display text-[19px] italic leading-[1.3] text-ochre">
                {index + 1}
              </span>
              {line[locale]}
            </li>
          ))}
        </ol>
      </section>
      <section className="flex gap-5">
        <Column title={t("ending.causes")} lines={ending.causes} />
        <Column title={t("ending.effects")} lines={ending.effects} />
      </section>
      {books ? (
        <section>
          <h4 className="text-[13px] font-semibold text-ochre-soft">{t("ending.books")}</h4>
          <ul className="mt-1.5 space-y-1 text-[14px] leading-snug text-ink-muted">
            {books.map((book) => (
              <li key={book.title}>
                {book.author}, <cite className="text-ink">{book.title}</cite>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
