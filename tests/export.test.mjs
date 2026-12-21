import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";

import { rotatePaths } from "../lib/rotation.mjs";

test("every RIS origin can open and appears once per round", () => {
  const { paths } = JSON.parse(readFileSync("lib/iran-paths.json", "utf8"));
  assert.equal(paths.length, 29);
  for (const path of paths) {
    assert.equal(path.length, 5);
    assert.equal(new Set(path).size, 5);
    assert.ok(path.every((asn) => asn > 0 && asn < 4200000000 && (asn < 64496 || asn > 65551)));
  }
  paths.forEach((path, i) => {
    const rotation = rotatePaths(paths, () => (i + 0.5) / paths.length);
    assert.deepEqual(rotation.next().value, path);
  });
  const rotation = rotatePaths(paths);
  for (let i = 0; i < 100; i++) {
    const round = paths.map(() => rotation.next().value);
    assert.equal(new Set(round.map((path) => path.at(-1))).size, paths.length);
    assert.deepEqual(new Set(round), new Set(paths));
  }
});

const exported = readdirSync("out", { recursive: true }).filter((x) => x.endsWith(".html"));
const html = (name) =>
  readFileSync("out/" + name + ".html", "utf8").replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
const pages = exported.filter((file) => !html(file.slice(0, -5)).includes('http-equiv="refresh"'));
test("all public pages have Persian headings and RTL layout", () => {
  for (const name of [
    "index",
    "rules",
    "cfp",
    "buyTicket",
    "irnog",
    "news",
    "about",
    "committee",
    "membership",
    "contact",
    "404",
  ])
    assert.ok(pages.includes(name + ".html"), name);
  for (const file of pages) {
    const page = html(file.slice(0, -5));
    assert.match(page, /<html[^>]*lang="fa"[^>]*dir="rtl"/, file);
    assert.equal(page.match(/<h1\b/g)?.length, 1, file);
    assert.match(page, /<h1[^>]*>[^<]*[آ-ی]/, file);
  }
});
test("internal links, anchors and assets resolve", () => {
  for (const file of exported) {
    const page = html(file.slice(0, -5));
    for (const [, url] of page.matchAll(/(?:href|src)="([^"]*)"/g)) {
      if (!url.startsWith("/") && !url.startsWith("#")) continue;
      const [path, id] = url.split("#");
      const base = path === "/" ? "index" : path ? path.substring(1).split("?")[0] : file.slice(0, -5);
      if (id) assert.ok(html(base).includes('id="' + id + '"'), file + ": " + url);
      else assert.ok(pages.includes(base + ".html") || existsSync("out/" + base), file + ": " + url);
    }
  }
});
test("all seven conferences and the Isfahan program are available", () => {
  for (let i = 1; i <= 7; i++) assert.ok(html("irnog").includes('href="/irnog/' + i + '"'));
  const seven = html("irnog/7");
  for (const word of ["اصفهان", "۱۸ اردیبهشت ۱۴۰۴", "کارگاه‌های", "برنامهٔ روز همایش", "فیلم کامل همایش"])
    assert.ok(seven.includes(word), word);
});
test("news is sourced from the matching Telegram posts", () => {
  const news = pages.filter((f) => /^news\/\d+\.html$/.test(f));
  assert.ok(news.length >= 9);
  for (const file of news) {
    const id = file.slice(5, -5);
    assert.match(id, /^\d{3,}$/);
    assert.ok(html("news").includes('href="/news/' + id + '"'));
    assert.ok(html("news/" + id).includes('href="https://t.me/irnog/' + id + '"'));
  }
});
test("press reports have dated sources, event links and no invented Telegram URLs", () => {
  const index = html("news");
  const dates = [...index.matchAll(/<time dateTime="([0-9-]+)"/gi)].map((m) => m[1]);
  assert.equal(dates.length, 13);
  assert.deepEqual(dates, [...dates].sort().reverse());
  for (const [slug, date, source, event] of [
    [
      "358",
      "2025-05-13",
      "https://labs.ripe.net/author/milad_afshari_1/irnog-beyond-tehran-growing-a-nationwide-network-operators-community-in-iran/",
      7,
    ],
    [
      "irnog4-hybrid",
      "2022-02-17",
      "https://labs.ripe.net/author/milad_afshari_1/the-irnog4-meeting/",
      4,
    ],
    ["irnog4-peivast", "2022-02-04", "https://peivast.com/p/124312", 4],
    ["irnog-origins", "2022-01-12", "https://peivast.com/p/121890", 1],
    [
      "irnog1-ripe",
      "2017-09-11",
      "https://labs.ripe.net/author/milad_afshari_1/the-first-iranian-nog-irnog1/",
      1,
    ],
  ]) {
    const page = html("news/" + slug);
    assert.ok(index.includes('href="/news/' + slug + '"'));
    for (const value of [date, source, 'href="/irnog/' + event + '"'])
      assert.ok(page.includes(value), value);
    if (slug !== "358") assert.doesNotMatch(page, /href="https:\/\/t.me\/irnog\//);
  }
});
test("committee portraits are distinct and the retired entry is absent", () => {
  for (const route of ["index", "committee"]) {
    const page = html(route);
    assert.doesNotMatch(page, /Keshizadeh|ابراهیم/i);
    const portraits = [...page.matchAll(/<img[^>]*src="(\/pics\/[^"]+)"/g)].map((m) => m[1]);
    assert.equal(new Set(portraits.map((path) => readFileSync("out" + path, "base64"))).size, 11);
    assert.ok(portraits.includes("/pics/vahid.png"));
    const team = page.match(/<ul class="team">(.+?)<\/ul>/s)[1];
    assert.equal(team.match(/<li>/g)?.length, 11);
    assert.equal(team.match(/<span>آیسان نظرمحمدی<\/span>/g)?.length, 1);
    assert.ok(team.includes("https://www.linkedin.com/in/aysan-nazarmohammadi-0b72b51a6/"));
    assert.ok(portraits.includes("/pics/aysan.jpg"));
  }
});
test("registration and proposals do not simulate submission", () => {
  assert.match(html("buyTicket"), /ثبت‌نام باز نیست/);
  for (const name of ["buyTicket", "cfp"])
    assert.doesNotMatch(html(name), /<form|buy ticket|submit|checkout/i);
});
test("brand, favicon and direct conference links are present", () => {
  assert.ok(existsSync("out/logo/identity.png"));
  for (const name of pages) {
    const page = html(name.slice(0, -5));
    assert.ok(page.includes('href="/logo/network.svg"'), name);
    assert.ok(!page.includes("/logo/Logo.png"), name);
  }
  for (let id = 1; id <= 7; id++) assert.ok(html("index").includes('href="/irnog/' + id + '"'));
});
test("the BGP illustration identifies itself and development credit is site-wide", () => {
  const home = html("index");
  assert.doesNotMatch(home, /class="phase"/);
  for (const value of ["شبیه‌سازی BGP", "BGP · UPDATE", "AS_PATH"])
    assert.ok(home.includes(value), value);
  for (const file of pages)
    assert.match(
      html(file.slice(0, -5)),
      /<footer>.*href="https:\/\/hoopadcloud\.com\/">امن افزار هوپاد<\/a>.*<\/footer>/s,
      file,
    );
});
test("theme and graph controls are available on every page", () => {
  for (const file of pages) {
    const page = html(file.slice(0, -5));
    assert.equal(page.match(/<canvas\b/g)?.length, 1, file);
    assert.match(page, /class="theme"/, file);
  }
  assert.doesNotMatch(html("index"), /class="routing"/);
});

test("FreeBSD credit follows the development sponsor on every page", () => {
  const badge = readFileSync("out/logo/power-button.gif");
  assert.equal(badge.readUInt16LE(6), 88);
  assert.equal(badge.readUInt16LE(8), 31);
  for (const file of pages) {
    const footer = html(file.slice(0, -5)).split("<footer>")[1].split("</footer>")[0];
    assert.doesNotMatch(footer, /©|href="#top"|بالای صفحه/, file);
    assert.ok(footer.includes('src="/logo/power-button.gif"'), file);
    assert.match(
      footer,
      /امن افزار هوپاد.*lang="en" dir="ltr" href="https:\/\/www\.freebsd\.org\/"><img [^>]*alt="Powered by FreeBSD"[^>]*><\/a>/s,
      file,
    );
  }
});
test("five named social logos in each footer and the contact section", () => {
  const names = ["telegram", "linkedin", "instagram", "youtube", "x"];
  for (const file of pages) {
    const page = html(file.slice(0, -5));
    const groups = [...page.matchAll(/<div class="social">(.+?)<\/div>/gs)];
    assert.equal(groups.length, file === "contact.html" ? 2 : 1, file);
    for (const [, group] of groups) {
      assert.equal(group.match(/<a /g)?.length, 5, file);
      assert.equal(group.match(/aria-label="[^"]+" title="[^"]+"/g)?.length, 5, file);
      for (const icon of names) assert.ok(group.includes('src="/logo/' + icon + '.svg"'), file + icon);
    }
  }
});

test("historical links resolve locally and no page depends on WordPress", () => {
  assert.equal(exported.length - pages.length, 60);
  for (const file of exported)
    assert.doesNotMatch(html(file.slice(0, -5)), /https?:\/\/(www\.)?irnog\.net\//i);
  for (let i = 1; i <= 7; i++) {
    for (const suffix of ["", "/index"])
      assert.ok(html("irnog" + i + suffix).includes('content="0;url=/irnog/' + i + '"'));
  }
  const pdfs = [...html("irnog/2").matchAll(/href="(\/wp-content\/[^"]+\.pdf)"/g)];
  assert.equal(pdfs.length, 7);
  for (const [, pdf] of pdfs)
    assert.equal(
      readFileSync("out" + pdf)
        .subarray(0, 5)
        .toString(),
      "%PDF-",
    );
});
test("only externally supplied rosters appear in the archive", () => {
  const file = process.env.IRNOG_ROSTER_FILE;
  const lists = file ? JSON.parse(readFileSync(file, "utf8")) : {};
  for (let id = 1; id <= 7; id++) {
    const count = lists[id]?.length ?? 0;
    const page = html("irnog/" + id);
    assert.equal((page.match(/scope="row"/g) || []).length, count);
    assert.equal(page.includes('href="#participants"'), count > 0);
    assert.equal(page.includes('id="participants"'), count > 0);
  }
});

test("event archive serves its own photos, sponsors and original rules", () => {
  const media = JSON.parse(readFileSync("lib/archive-media.json", "utf8"));
  for (const path of Object.values(media).flat()) {
    assert.ok(path && existsSync("out" + path), path);
  }
  assert.equal(media[1].length, 48);
  assert.equal(media.thumbnails.length, 48);
  assert.ok(html("irnog/4").includes('src="/logo/sindad.png"'));
  assert.ok(html("rules").includes('id="original"'));
});

test("gallery lists distinct full-size photos and links the separate Shiraz archive", () => {
  const page = html("gallery");
  assert.ok(html("index").includes('href="/gallery"'));
  assert.ok(page.includes('href="https://t.me/irnog/267"'));
  const images = [...page.matchAll(/<a href="(\/(?:gallery|events|wp-content)\/[^"]+)"><img/g)].map(
    (m) => m[1],
  );
  assert.equal(images.length, 112);
  const originals = new Set(images.map((path) => readFileSync("out" + path, "base64")));
  assert.equal(originals.size, images.length);
  for (const id of [1, 2, 4, 5, 6, 7]) assert.ok(page.includes('href="/irnog/' + id + '"'));
});
