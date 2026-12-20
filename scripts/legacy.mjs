// Keep historical WordPress URLs working on plain static hosts, with and
// without the trailing slash. A visible link also works without JavaScript.
import { mkdirSync, writeFileSync } from "node:fs";
const aliases = {
  home: "/",
  irnogpc: "/committee",
  "شیوه-نامه": "/rules#original",
  رویدادها: "/irnog",
  "مکان-ها": "/irnog",
  "دسته-بندی-ها": "/irnog",
  "تگ-ها": "/irnog",
  "ثبت-نام-های-من": "/buyTicket",
  live: "/irnog/7",
  "irnog4-registration": "/buyTicket",
  "irnog4-presentation-form": "/cfp",
  "irnog5-registration": "/buyTicket",
  "irnog5-presentation-form": "/cfp",
  "irnog5-bgpsecurity": "/irnog/5#workshops",
  "irnog5-ipv6fundamentals": "/irnog/5#workshops",
  "registration-irnog6": "/buyTicket",
  "irnog6-presentation": "/cfp",
  "dnssec-irnog6": "/irnog/6#workshops",
  "ripemeasurementtools-irnog6": "/irnog/6#workshops",
  "ipv6fundamentals-irnog6": "/irnog/6#workshops",
  "irnog7-presentation": "/cfp",
  "ipv6fundamentals-irnog7": "/irnog/7#workshops",
  "advanced-network-security-irnog7": "/irnog/7#workshops",
};
for (let i = 1; i <= 7; i++) aliases["irnog" + i] = "/irnog/" + i;
for (const [name, target] of Object.entries(aliases)) {
  const page = `<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="refresh" content="0;url=${target}"><link rel="canonical" href="${target}"><title>بایگانی ایرناگ</title></head><body><h1>بایگانی ایرناگ</h1><a href="${target}">رفتن به صفحهٔ جدید</a></body></html>`;
  mkdirSync("out/" + name, { recursive: true });
  writeFileSync("out/" + name + "/index.html", page);
  writeFileSync("out/" + name + ".html", page);
}
