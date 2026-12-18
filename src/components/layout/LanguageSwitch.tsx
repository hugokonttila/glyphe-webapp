"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";

type Props = { className?: string; onNavigate?: () => void };

export function LanguageSwitch({ className, onNavigate }: Props) {
  const t = useTranslations("Nav");
  const locale = useLocale();
  const pathname = usePathname();
  const other = locale === "fr" ? "en" : "fr";

  return (
    <Link
      href={pathname}
      locale={other}
      hrefLang={other}
      lang={other}
      className={className}
      title={t("switchToLabel")}
      onClick={onNavigate}
    >
      <span aria-hidden="true">{other.toUpperCase()}</span>
      <span className="visually-hidden">{t("switchTo")}</span>
    </Link>
  );
}
