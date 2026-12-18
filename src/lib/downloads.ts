/**
 * PDFs are served from S3 + CloudFront in production (see docs/specs).
 * Locally they sit in public/telechargements (gitignored).
 */
const base = (
  process.env.NEXT_PUBLIC_DOWNLOADS_BASE_URL ?? "/telechargements"
).replace(/\/$/, "");

export function downloadUrl(file: string): string {
  return `${base}/${file}`;
}
