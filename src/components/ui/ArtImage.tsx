import ExportedImage, {
  type ExportedImageProps,
} from "next-image-export-optimizer";

/**
 * `next/image` for the static export. The art is resized and converted to WebP
 * at build time (`npm run build` runs next-image-export-optimizer), since there
 * is no image server behind CloudFront.
 *
 * No blur placeholder: most of the art is transparent cut-outs, and the
 * placeholder images are not generated.
 */
export function ArtImage(props: ExportedImageProps) {
  return <ExportedImage placeholder="empty" {...props} />;
}
