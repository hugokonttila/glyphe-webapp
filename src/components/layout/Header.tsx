import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import styles from "./Header.module.css";
import { LanguageSwitch } from "./LanguageSwitch";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";

export function Header() {
  const t = useTranslations("Nav");

  return (
    <header className={styles.header}>
      <div className={`wrap ${styles.inner}`}>
        <Link
          href="/"
          className={`titre ${styles.wordmark}`}
          aria-label={t("home")}
        >
          Glyphes
        </Link>
        <nav aria-label={t("label")} className={styles.nav}>
          <NavLinks className={styles.links} linkClassName={styles.link} />
        </nav>
        <div className={styles.actions}>
          <LanguageSwitch className={styles.lang} />
          <Link href="/ressources" className={styles.cta}>
            {t("cta")}
          </Link>
        </div>
        <div className={styles.mobile}>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
