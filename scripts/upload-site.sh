#!/usr/bin/env bash
# Uploads the static export (out/) to the site bucket and invalidates CloudFront.
# Run after `npm run build`. Used by .github/workflows/deploy.yml; works locally
# too with AWS credentials that can write to the bucket.
#
#   scripts/upload-site.sh <site-bucket-name> <distribution-id>
#
# Both values are outputs of the GlyphesSite stack.
set -euo pipefail

if [[ $# -ne 2 ]]; then
  echo "Usage: $0 <site-bucket-name> <distribution-id>" >&2
  exit 1
fi
bucket="$1"
distribution="$2"

if [[ ! -f out/fr.html ]]; then
  echo "out/ is missing or incomplete: run npm run build first." >&2
  exit 1
fi

# Hashed file names: cache for a year everywhere.
immutable="public, max-age=31536000, immutable"
# Pages and RSC payloads: browsers always revalidate; CloudFront keeps them
# until the invalidation at the end of each deploy.
document="public, max-age=0, s-maxage=31536000, must-revalidate"

echo "→ Hashed assets"
aws s3 sync out/_next/static "s3://${bucket}/_next/static" \
  --cache-control "$immutable" --no-progress --only-show-errors
aws s3 sync out/img "s3://${bucket}/img" \
  --cache-control "$immutable" --content-type image/webp --no-progress --only-show-errors

# Pages last, so they never reference assets that are not uploaded yet.
# --delete removes pages that no longer exist; old hashed assets are kept for
# pages still open in browsers. PDFs live in their own bucket.
echo "→ Pages"
aws s3 sync out "s3://${bucket}" \
  --delete \
  --exclude "_next/static/*" \
  --exclude "img/*" \
  --exclude "telechargements/*" \
  --cache-control "$document" --no-progress --only-show-errors

echo "→ CloudFront invalidation"
aws cloudfront create-invalidation \
  --distribution-id "$distribution" \
  --paths "/*" \
  --query "Invalidation.Id" --output text
