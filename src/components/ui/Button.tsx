import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import styles from "./Button.module.css";
import { ArrowIcon, DownloadIcon } from "./icons";

type Variant = "cire" | "encre" | "contour" | "lien";

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  icon?: "download" | "arrow";
  /** Renders a plain <a download> for files instead of an in-app link. */
  file?: boolean;
  /** Accessible name when the visible text is not enough (e.g. file size). */
  "aria-label"?: string;
  className?: string;
};

export function Button({
  href,
  children,
  variant = "cire",
  icon,
  file = false,
  className,
  ...rest
}: Props) {
  const classes = [styles.button, styles[variant], className]
    .filter(Boolean)
    .join(" ");
  const content = (
    <>
      <span>{children}</span>
      {icon === "download" && <DownloadIcon className={styles.icon} />}
      {icon === "arrow" && <ArrowIcon className={styles.icon} />}
    </>
  );

  if (file) {
    return (
      <a
        href={href}
        className={classes}
        download
        aria-label={rest["aria-label"]}
      >
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} aria-label={rest["aria-label"]}>
      {content}
    </Link>
  );
}
