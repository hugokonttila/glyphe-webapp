// Tests for the CloudFront Function in functions/routing.js.
// The function is a plain script (no modules in CloudFront Functions), so it is
// evaluated the way CloudFront runs it and its `handler` is called directly.

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";

const source = readFileSync(
  new URL("../functions/routing.js", import.meta.url),
  "utf8",
);
const handler = new Function(`${source}\nreturn handler;`)();

function request(uri, querystring = {}) {
  return handler({ request: { uri, querystring } });
}

function rewritesTo(uri, expected) {
  const result = request(uri);
  assert.equal(result.statusCode, undefined, `${uri} should not redirect`);
  assert.equal(result.uri, expected);
}

function redirectsTo(uri, expected, querystring) {
  const result = request(uri, querystring);
  assert.equal(result.statusCode, 308, `${uri} should redirect`);
  assert.equal(result.headers.location.value, expected);
}

describe("routing: pages", () => {
  it("serves French pages without a prefix", () => {
    rewritesTo("/", "/fr.html");
    rewritesTo("/univers", "/fr/univers.html");
    rewritesTo(
      "/aventures/temple-ecarlate",
      "/fr/aventures/temple-ecarlate.html",
    );
  });

  it("serves English pages under /en", () => {
    rewritesTo("/en", "/en.html");
    rewritesTo("/en/jeu", "/en/jeu.html");
  });

  it("does not treat paths that merely start with 'en' as English", () => {
    rewritesTo("/enigmes", "/fr/enigmes.html");
  });
});

describe("routing: RSC payloads for client navigation", () => {
  it("maps page payloads", () => {
    rewritesTo("/jeu.txt", "/fr/jeu.txt");
    rewritesTo("/index.txt", "/fr.txt");
    rewritesTo("/en.txt", "/en.txt");
    rewritesTo("/en/index.txt", "/en.txt");
  });

  it("maps segment prefetch files", () => {
    rewritesTo("/__next._tree.txt", "/fr/__next._tree.txt");
    rewritesTo(
      "/jeu/__next.$d$locale.jeu.__PAGE__.txt",
      "/fr/jeu/__next.$d$locale.jeu.__PAGE__.txt",
    );
    rewritesTo(
      "/en/__next.$d$locale.__PAGE__.txt",
      "/en/__next.$d$locale.__PAGE__.txt",
    );
  });
});

describe("routing: files served as is", () => {
  for (const uri of [
    "/_next/static/chunks/app.js",
    "/img/carte-opt-1080.WEBP",
    "/telechargements/glyphes-module-coeur.pdf",
    "/robots.txt",
    "/sitemap.xml",
    "/icon.svg",
    "/fr/introuvable.html",
  ]) {
    it(uri, () => rewritesTo(uri, uri));
  }
});

describe("routing: redirects", () => {
  it("drops the default locale prefix", () => {
    redirectsTo("/fr", "/");
    redirectsTo("/fr/jeu", "/jeu");
  });

  it("removes trailing slashes", () => {
    redirectsTo("/jeu/", "/jeu");
    redirectsTo("/en/", "/en");
  });

  it("sends /aventures to the only adventure", () => {
    redirectsTo("/aventures", "/aventures/temple-ecarlate");
    redirectsTo("/en/aventures", "/en/aventures/temple-ecarlate");
  });

  it("keeps the query string", () => {
    redirectsTo("/fr/jeu", "/jeu?utm_source=discord&a=1&a=2", {
      utm_source: { value: "discord" },
      a: { value: "1", multiValue: [{ value: "1" }, { value: "2" }] },
    });
  });
});
