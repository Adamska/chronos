import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, EB_Garamond, Instrument_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { I18nProvider } from "@/i18n/I18nProvider";
import { DEFAULT_LOCALE, LOCALES, isLocale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import "../globals.css";

const sans = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument", display: "swap" });
const display = Cormorant_Garamond({ subsets: ["latin", "latin-ext"], variable: "--font-cormorant", weight: ["500", "600", "700"], style: ["normal", "italic"], display: "swap" });
const reading = EB_Garamond({ subsets: ["latin", "latin-ext"], variable: "--font-garamond", style: ["normal", "italic"], display: "swap" });

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const dictionary = dictionaries[isLocale(lang) ? lang : DEFAULT_LOCALE];
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
    title: dictionary["meta.title"],
    description: dictionary["meta.description"],
  };
}

export const viewport: Viewport = {
  themeColor: "#0b0a08",
  colorScheme: "dark",
  viewportFit: "cover",
};

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export default async function RootLayout({ children, params }: { children: ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const locale = isLocale(lang) ? lang : DEFAULT_LOCALE;
  return (
    <html lang={locale} className={`${sans.variable} ${display.variable} ${reading.variable}`}>
      <body className="font-sans">
        <I18nProvider locale={locale}>{children}</I18nProvider>
      </body>
    </html>
  );
}
