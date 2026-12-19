// CloudFront Function (runtime cloudfront-js-2.0), viewer-request event.
//
// The site is a Next.js static export (`out/`). This function does what
// next-intl's middleware did on a Node server:
// - French is the default locale and has no prefix: `/univers` serves `fr/univers.html`.
// - English lives under `/en`: `/en/univers` serves `en/univers.html`.
// - `/fr/...` redirects to the unprefixed URL, trailing slashes are removed.
// - A few fixed redirects (`/aventures` has one adventure so far).
// Client-side navigation fetches RSC payloads (`*.txt`) on the same paths, so
// they get the same locale mapping.
//
// Keep it ES5-ish: CloudFront Functions have a restricted JavaScript runtime.
// Tested by `infra/test/routing.test.mjs`; `npm run preview` runs it locally.

var DEFAULT_LOCALE = "fr";
var PREFIXED_LOCALES = ["en"];

var REDIRECTS = {
  "/aventures": "/aventures/temple-ecarlate",
  "/en/aventures": "/en/aventures/temple-ecarlate",
};

// Served as is, from the bucket root or a dedicated behavior.
var PASSTHROUGH_PREFIXES = ["/_next/", "/img/", "/telechargements/"];
var ROOT_FILES = {
  "/robots.txt": true,
  "/sitemap.xml": true,
  "/icon.svg": true,
  "/favicon.ico": true,
};

function serializeQuery(querystring) {
  var parts = [];
  for (var key in querystring) {
    var entry = querystring[key];
    var values = entry.multiValue ? entry.multiValue : [entry];
    for (var i = 0; i < values.length; i++) {
      parts.push(values[i].value === "" ? key : key + "=" + values[i].value);
    }
  }
  return parts.length ? "?" + parts.join("&") : "";
}

function redirect(location, request) {
  return {
    statusCode: 308,
    statusDescription: "Permanent Redirect",
    headers: {
      location: { value: location + serializeQuery(request.querystring || {}) },
      "cache-control": { value: "public, max-age=3600" },
    },
  };
}

function localeOf(uri) {
  for (var i = 0; i < PREFIXED_LOCALES.length; i++) {
    var prefix = "/" + PREFIXED_LOCALES[i];
    // `/en.txt` is the RSC payload of the `/en` home page.
    if (
      uri === prefix ||
      uri === prefix + ".txt" ||
      uri.indexOf(prefix + "/") === 0
    ) {
      return PREFIXED_LOCALES[i];
    }
  }
  return null;
}

function handler(event) {
  var request = event.request;
  var uri = request.uri;

  for (var i = 0; i < PASSTHROUGH_PREFIXES.length; i++) {
    if (uri.indexOf(PASSTHROUGH_PREFIXES[i]) === 0) return request;
  }
  if (ROOT_FILES[uri]) return request;
  // Already-mapped files, e.g. the 404 page CloudFront fetches for error
  // responses (`/fr/introuvable.html`).
  if (/\.html$/.test(uri)) return request;

  if (uri.length > 1 && uri.charAt(uri.length - 1) === "/") {
    return redirect(uri.replace(/\/+$/, "") || "/", request);
  }

  var defaultPrefix = "/" + DEFAULT_LOCALE;
  if (uri === defaultPrefix || uri.indexOf(defaultPrefix + "/") === 0) {
    return redirect(uri.slice(defaultPrefix.length) || "/", request);
  }

  if (REDIRECTS[uri]) return redirect(REDIRECTS[uri], request);

  var locale = localeOf(uri);
  var path = locale ? uri : uri === "/" ? defaultPrefix : defaultPrefix + uri;

  // The home page's RSC payload is `fr.txt`, not `fr/index.txt`.
  path = path.replace(/\/index\.txt$/, ".txt");

  var lastSegment = path.slice(path.lastIndexOf("/") + 1);
  if (lastSegment.indexOf(".") === -1) path += ".html";

  request.uri = path;
  return request;
}
