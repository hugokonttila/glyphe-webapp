import { useTranslations } from "next-intl";
import sceau from "@/assets/art/glyphe_transfert_blanc.png";
import { ArtImage } from "@/components/ui/ArtImage";
import { Link } from "@/i18n/navigation";
import { navItems, social } from "@/lib/site";
import styles from "./Footer.module.css";
import { NewsletterForm } from "./NewsletterForm";

export function Footer() {
  const t = useTranslations("Footer");
  const tn = useTranslations("Newsletter");
  const tnav = useTranslations("Nav");

  return (
    <footer className="encre">
      <section className={styles.communaute} aria-labelledby="communaute-titre">
        <ArtImage
          src={sceau}
          alt=""
          aria-hidden="true"
          className={styles.filigrane}
          sizes="460px"
        />
        <div className={`wrap ${styles.grid}`}>
          <div className={styles.intro} data-reveal>
            <h2 className={`titre ${styles.title}`} id="communaute-titre">
              {tn("title")}
            </h2>
            <p className="lead muted">{tn("text")}</p>
          </div>
          <div>
            <NewsletterForm />
            <ul className={styles.social} aria-label={tn("social")}>
              {social.map((s) => (
                <li key={s.id}>
                  <a href={s.href}>{s.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <div className={`wrap ${styles.bas}`}>
        <div className={styles.signature}>
          <p className={`titre ${styles.wordmark}`}>Glyphes</p>
          <p className={`muted ${styles.small}`}>
            {t("line")}
            <br />
            {t("credits")}
          </p>
        </div>
        <ul className={styles.liens}>
          {navItems.map((item) => (
            <li key={item.key}>
              <Link href={item.href}>{tnav(item.key)}</Link>
            </li>
          ))}
          <li>
            <Link href="/mentions-legales">{t("legal")}</Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}
