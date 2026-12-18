import type { ReactNode } from "react";
import styles from "./SectionHead.module.css";

type Props = {
  label: string;
  title: ReactNode;
  id?: string;
  as?: "h1" | "h2";
  /** Aurore label, for Encre grounds. */
  accent?: boolean;
  size?: "h1" | "h2";
  className?: string;
};

export function SectionHead({
  label,
  title,
  id,
  as: Heading = "h2",
  accent = false,
  size = "h2",
  className,
}: Props) {
  return (
    <div
      className={[styles.head, className].filter(Boolean).join(" ")}
      data-reveal
    >
      <p className={`label ${accent ? styles.accent : "muted"}`}>{label}</p>
      <Heading id={id} className={`titre ${styles[size]}`}>
        {title}
      </Heading>
    </div>
  );
}
