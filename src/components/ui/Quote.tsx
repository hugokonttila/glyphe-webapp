import styles from "./Quote.module.css";

export function Quote({ text, by }: { text: string; by: string }) {
  return (
    <figure className={styles.quote}>
      <blockquote className={`recit ${styles.text}`}>
        <p>« {text} »</p>
      </blockquote>
      <figcaption className={`muted ${styles.by}`}>— {by}</figcaption>
    </figure>
  );
}
