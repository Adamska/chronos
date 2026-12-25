import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/hud/Logo";
import { Cartouche } from "@/components/ui/Engraving";
import { CATALOG, localizedEntry } from "@/data/catalog";
import { COVERS, coverUrl } from "@/data/covers";
import { OLD_MAPS } from "@/data/oldMaps";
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
    <div className="reading-page mx-auto max-w-[1100px] px-5 pb-24 wide:px-12">
      <header className="flex items-center justify-between py-6">
        <Link href={`/${locale}`} aria-label={content.back}>
          <Logo />
        </Link>
        <Link href={`/${locale}`} className="button-quiet">
          {content.back}
        </Link>
      </header>
      <main>
        <div className="mx-auto mt-10 max-w-[46rem] text-center">
          <Cartouche plaque={<p className="font-display text-[19px] italic leading-none text-ochre-soft wide:text-[23px]">Chronos</p>}>
            <h1 className="text-balance py-3 font-display text-[40px] font-medium leading-none tracking-[-0.02em] wide:py-5 wide:text-[64px]">{content.title}</h1>
          </Cartouche>
          <p className="mt-9 text-pretty font-serif text-[21px] leading-[1.5] text-ink/90">{content.lede}</p>
        </div>
        <div className="mt-16 space-y-12">
          {content.sections.map((section) => (
            <section key={section.title} className="grid gap-3 border-t border-hairline pt-6 wide:grid-cols-[17rem_1fr] wide:gap-10">
              <h2 className="text-balance font-display text-[24px] leading-tight">{section.title}</h2>
              <div className="max-w-[40rem] space-y-4 font-serif text-[18px] leading-[1.6] text-ink/85">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
        <section className="mt-20">
          <h2 className="font-display text-[30px]">{content.platesTitle}</h2>
          <div className="mt-6 space-y-9">
            {content.plates.map((plate) => (
              <figure key={plate.id}>
                <img src={`/plates/${plate.id}.webp`} alt={plate.names} loading="lazy" width={1500} height={plate.id === "ships" ? 520 : 779} className="h-auto w-full" />
                <figcaption className="mt-3 grid gap-1 wide:grid-cols-[17rem_1fr] wide:gap-10">
                  <span className="font-display text-[20px] italic text-ochre-soft">{plate.title}</span>
                  <span className="max-w-[40rem] font-serif text-[16px] leading-snug text-ink/80">{plate.names}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
        <section className="mt-16">
          <h2 className="font-display text-[30px]">{content.sourcesTitle}</h2>
          <ul className="mt-5 divide-y divide-hairline border-y border-hairline">
            {content.sources.map((source) => (
              <li key={source.name} className="grid gap-1 py-4 text-[15px] wide:grid-cols-[1.2fr_1.4fr_0.9fr] wide:gap-6">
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
          <h2 className="font-display text-[30px]">{content.oldMapsTitle}</h2>
          <ul className="mt-5 grid gap-x-8 gap-y-3 font-serif text-[17px] wide:grid-cols-2">
            {OLD_MAPS.map((map) => (
              <li key={map.id}>
                <a href={map.page} target="_blank" rel="noreferrer" className={link}>
                  {map.title[locale]}
                </a>
                <span className="text-ink-muted"> · {map.year}</span>
              </li>
            ))}
          </ul>
        </section>
        <section className="mt-16">
          <h2 className="font-display text-[30px]">{content.coversTitle}</h2>
          <p className="mt-2 text-[15px] text-ink-muted">{content.coversNote}</p>
          <ul className="mt-6 grid gap-x-8 gap-y-5 wide:grid-cols-2">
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
