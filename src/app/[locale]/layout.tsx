import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { routing } from "@/i18n/routing";
import { fontVariables } from "@/lib/fonts";
import { alternates } from "@/lib/metadata";
import { siteUrl } from "@/lib/site";
import "@/styles/globals.css";
import styles from "./layout.module.css";

type Props = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "Meta" });
  return {
    metadataBase: new URL(siteUrl),
    title: { default: t("defaultTitle"), template: t("titleTemplate") },
    description: t("description"),
    alternates: alternates(locale, "/"),
    openGraph: {
      type: "website",
      siteName: t("siteName"),
      locale: locale === "fr" ? "fr_FR" : "en_GB",
    },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const t = await getTranslations("Common");
  const messages = await getMessages();

  return (
    <html lang={locale} className={fontVariables}>
      <body>
        <a href="#contenu" className={styles.skipLink}>
          {t("skipLink")}
        </a>
        {/* Only the namespaces client components need are sent to the browser. */}
        <NextIntlClientProvider
          messages={{ Nav: messages.Nav, Newsletter: messages.Newsletter }}
        >
          <Header />
          <main id="contenu">{children}</main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
