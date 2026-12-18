import type { ReactNode } from "react";
import { Cartouche } from "./Cartouche";
import styles from "./PageHero.module.css";
import { Sigil, type SigilName } from "./Sigil";

type Props = {
  label: string;
  title: string;
  lead: string;
  sigil?: SigilName;
  children?: ReactNode;
};

/** Inner-page opening: label, cartouche title, lead, faint sigil. */
export function PageHero({
  label,
  title,
  lead,
  sigil = "vue",
  children,
}: Props) {
  return (
    <section className={styles.hero}>
      <Sigil name={sigil} className={styles.sigil} sizes="560px" />
      <div className={`wrap ${styles.inner}`}>
        <p className="label muted">{label}</p>
        <Cartouche>{title}</Cartouche>
        <p className={`lead ${styles.lead}`}>{lead}</p>
        {children}
      </div>
    </section>
  );
}
