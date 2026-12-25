import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/hud/Logo";
import { CATALOG, localizedEntry } from "@/data/catalog";
import { COVERS, coverUrl } from "@/data/covers";
import { DEFAULT_LOCALE, type Locale, isLocale } from "@/i18n/config";
import { aboutEn } from "@/i18n/content/about/en";
import { aboutFr } from "@/i18n/content/about/fr";

type Params = Promise<{ lang: string }>;

const resolve = async (params: Params): Promise<Locale> => {
  const { lang } = await params;
  return isLocale(lang) ? lang : DEFAULT_LOCALE;
};

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const content = (await resolve(params)) === "fr" ? aboutFr : aboutEn;
  return { title: `${content.title} · Chronos`, description: content.lede, alternates: { languages: { en: "/en/about", fr: "/fr/about" } } };
}

export default async function AboutPage({ params }: { params: Params }) {
  const locale = await resolve(params);
  const content = locale === "fr" ? aboutFr : aboutEn;
  const covers = CATALOG.flatMap((entry) => {
    const cover = COVERS[entry.id];
    return cover ? [{ id: entry.id, story: localizedEntry(entry, locale).title, cover }] : [];
  });
  const link = "text-ink underline decoration-ochre/60 underline-offset-4 hover:decoration-ochre";

  return (
    <div className="reading-page mx-auto max-w-[1100px] px-5 pb-24 md:px-12">
      <header className="flex items-center justify-between py-6">
        <Link href={`/${locale}`} aria-label={content.back}>
          <Logo />
        </Link>
        <Link href={`/${locale}`} className="button-quiet">
          {content.back}
        </Link>
      </header>
      <main>
        <h1 className="mt-14 text-balance font-display text-[44px] font-medium leading-none tracking-[-0.02em] md:text-[68px]">{content.title}</h1>
        <p className="mt-6 max-w-[42rem] text-pretty font-serif text-[21px] leading-[1.5] text-ink/90">{content.lede}</p>
        <div className="mt-16 space-y-12">
          {content.sections.map((section) => (
            <section key={section.title} className="grid gap-3 border-t border-hairline pt-6 md:grid-cols-[17rem_1fr] md:gap-10">
              <h2 className="text-balance font-display text-[24px] leading-tight">{section.title}</h2>
              <div className="max-w-[40rem] space-y-4 font-serif text-[18px] leading-[1.6] text-ink/85">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
        <section className="mt-16">
          <h2 className="font-display text-[30px]">{content.sourcesTitle}</h2>
          <ul className="mt-5 divide-y divide-hairline border-y border-hairline">
            {content.sources.map((source) => (
              <li key={source.name} className="grid gap-1 py-4 text-[15px] md:grid-cols-[1.2fr_1.4fr_0.9fr] md:gap-6">
                <a href={source.url} target="_blank" rel="noreferrer" className={`${link} justify-self-start`}>
                  {source.name}
                </a>
                <span className="text-ink/85">{source.use}</span>
                <span className="text-ink-muted">{source.license}</span>
              </li>
            ))}
          </ul>
        </section>
        <section className="mt-16">
          <h2 className="font-display text-[30px]">{content.coversTitle}</h2>
          <p className="mt-2 text-[15px] text-ink-muted">{content.coversNote}</p>
          <ul className="mt-6 grid gap-x-8 gap-y-5 md:grid-cols-2">
            {covers.map(({ id, story, cover }) => (
              <li key={id} className="flex gap-4">
                <img src={coverUrl(id, true)} alt="" loading="lazy" className="h-16 w-24 shrink-0 rounded-lg object-cover" />
                <div className="min-w-0 text-[14px] leading-snug">
                  <p className="text-ink-muted">{story}</p>
                  <a href={cover.page} target="_blank" rel="noreferrer" className={link}>
                    {cover.title[locale]}
                  </a>
                  <p className="text-ink-muted">{[cover.author, cover.license].filter(Boolean).join(" · ")}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
