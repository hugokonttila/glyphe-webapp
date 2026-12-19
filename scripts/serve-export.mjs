// Serves the static export (`out/`) the way CloudFront does in production:
// every request goes through infra/functions/routing.js, missing files get the
// 404 page with a 404 status. Use it to check the export before deploying.
//
//   npm run build && npm run preview   →  http://localhost:4173

import { readFileSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const outDir = join(root, "out");
const port = Number(process.env.PORT ?? 4173);
const notFoundPage = "/fr/introuvable.html";

const handler = new Function(
  `${readFileSync(join(root, "infra/functions/routing.js"), "utf8")}\nreturn handler;`,
)();

const types = {
  ".html": "text/html; charset=utf-8",
  ".txt": "text/x-component; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".xml": "application/xml",
  ".pdf": "application/pdf",
  ".ico": "image/x-icon",
};

function toCloudFrontQuery(searchParams) {
  const query = {};
  for (const [key, value] of searchParams) {
    if (query[key]) {
      query[key].multiValue ??= [{ value: query[key].value }];
      query[key].multiValue.push({ value });
    } else {
      query[key] = { value };
    }
  }
  return query;
}

function readFromOut(uri) {
  const file = normalize(join(outDir, decodeURIComponent(uri)));
  if (!file.startsWith(outDir)) return null;
  try {
    if (!statSync(file).isFile()) return null;
    return {
      body: readFileSync(file),
      type: types[extname(file).toLowerCase()],
    };
  } catch {
    return null;
  }
}

createServer((req, res) => {
  const url = new URL(req.url, `http://localhost:${port}`);
  const result = handler({
    request: {
      uri: url.pathname,
      querystring: toCloudFrontQuery(url.searchParams),
    },
  });

  if (result.statusCode) {
    res.writeHead(result.statusCode, {
      location: result.headers.location.value,
    });
    res.end();
    console.log(
      result.statusCode,
      url.pathname,
      "→",
      result.headers.location.value,
    );
    return;
  }

  // On Windows, Next writes route segment files as nested folders
  // (`__next.$d$locale/__PAGE__.txt`) instead of `__next.$d$locale.__PAGE__.txt`.
  // Linux builds (CI) are correct; this fallback only keeps local previews quiet.
  const found =
    readFromOut(result.uri) ??
    readFromOut(
      result.uri.replace(
        /__next\.(.+)\.txt$/,
        (_, segments) => `__next.${segments.split(".").join("/")}.txt`,
      ),
    );
  const served = found ?? readFromOut(notFoundPage);
  const status = found ? 200 : 404;
  res.writeHead(status, {
    "content-type": served?.type ?? "text/plain",
  });
  res.end(served?.body ?? "Not found");
  if (!found) console.log(404, url.pathname, "→", result.uri);
}).listen(port, () => {
  console.log(
    `Static export served like CloudFront on http://localhost:${port}`,
  );
});
