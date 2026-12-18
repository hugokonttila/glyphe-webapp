import type { ReactNode } from "react";
import styles from "./Cartouche.module.css";

/** The Art-deco title frame from the books, as a themeable inline SVG. */
export function Cartouche({ children }: { children: ReactNode }) {
  return (
    <div className={styles.cartouche}>
      <svg
        className={styles.frame}
        viewBox="0 0 520 100"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M56 3H464V58H500V97H476V70H352V80H168V70H44V97H20V58H56Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M64 11H456V50"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
          opacity="0.5"
        />
        <rect
          x="26"
          y="64"
          width="12"
          height="27"
          fill="currentColor"
          opacity="0.15"
        />
        <rect
          x="482"
          y="64"
          width="12"
          height="27"
          fill="currentColor"
          opacity="0.15"
        />
      </svg>
      <h1 className={`titre ${styles.title}`}>{children}</h1>
    </div>
  );
}
