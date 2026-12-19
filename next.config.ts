import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

/**
 * The site is a static export served from S3 + CloudFront (see `infra/`).
 * What a Node server would normally do lives in CloudFront instead:
 * - locale routing and redirects: `infra/functions/routing.js`
 * - security headers: the response headers policy in `infra/lib/site-stack.ts`
 * Images are resized and converted to WebP after the build by
 * next-image-export-optimizer (`npm run build`).
 */
const nextConfig: NextConfig = {
  output: "export",
  images: {
    loader: "custom",
    imageSizes: [64, 128, 256, 384],
    deviceSizes: [640, 828, 1080, 1440, 1920, 2560],
  },
  transpilePackages: ["next-image-export-optimizer"],
  env: {
    nextImageExportOptimizer_imageFolderPath: "public/images",
    nextImageExportOptimizer_exportFolderPath: "out",
    nextImageExportOptimizer_quality: "78",
    nextImageExportOptimizer_storePicturesInWEBP: "true",
    nextImageExportOptimizer_exportFolderName: "img",
    nextImageExportOptimizer_generateAndUseBlurImages: "false",
    nextImageExportOptimizer_remoteImageCacheTTL: "0",
  },
};

export default withNextIntl(nextConfig);
