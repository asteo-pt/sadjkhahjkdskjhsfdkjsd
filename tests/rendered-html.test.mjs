import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const projectRoot = new URL("../", import.meta.url);

async function loadWorker() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);
  return worker;
}

async function render(worker, pathname) {
  return worker.fetch(
    new Request(`http://localhost${pathname}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the comparison page and four design routes", async () => {
  const worker = await loadWorker();
  const routes = ["/", "/designs", "/design-a", "/design-b", "/design-c", "/design-d"];

  for (const route of routes) {
    const response = await render(worker, route);
    assert.equal(response.status, 200, `${route} should render successfully`);
    assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

    const html = await response.text();
    assert.match(html, /망원경으로 보이는 세상/);
    assert.doesNotMatch(html, /codex-preview|Your site is taking shape|react-loading-skeleton/i);
  }
});

test("uses design A as the official homepage", async () => {
  const worker = await loadWorker();
  const [homeResponse, comparisonResponse] = await Promise.all([
    render(worker, "/"),
    render(worker, "/designs"),
  ]);

  const [homeHtml, comparisonHtml] = await Promise.all([
    homeResponse.text(),
    comparisonResponse.text(),
  ]);

  assert.match(homeHtml, /id="design-a-title"/);
  assert.doesNotMatch(homeHtml, /DESIGN DIRECTIONS/);
  assert.match(comparisonHtml, /DESIGN DIRECTIONS/);
});

test("keeps content shared and required image assets available", async () => {
  const [content, layout, packageJson] = await Promise.all([
    readFile(new URL("../app/data/site-content.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
    access(new URL("../public/images/observatory-star-trail.jpg", import.meta.url)),
    access(new URL("../public/og.png", import.meta.url)),
  ]);

  assert.match(content, /망원경으로 보이는 세상/);
  assert.match(content, /추후 공개/);
  assert.match(content, /designOptions/);
  assert.match(layout, /lang="ko"/);
  assert.match(packageJson, /"lucide-react"/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
  await assert.rejects(access(new URL("app/_sites-preview", projectRoot)));
});
