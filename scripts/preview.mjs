import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { readdirSync } from "node:fs";
import { extname, relative, join } from "node:path";

const types = {
  ".pdf": "application/pdf",
  ".html": "text/html; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".webp": "image/webp",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".json": "application/json",
};
const files = new Set(
  readdirSync("out", { recursive: true, withFileTypes: true })
    .filter((f) => f.isFile())
    .map((f) => "/" + relative("out", join(f.parentPath, f.name))),
);
const port = Number(process.env.PORT || 3000);
createServer(async (req, res) => {
  try {
    const path = decodeURIComponent(req.url.split("?")[0]);
    const file = path.endsWith("/") ? path + "index.html" : files.has(path) ? path : path + ".html";
    const found = files.has(file);
    const target = found ? file : "/404.html";
    const data = await readFile("out" + target);
    res.writeHead(found ? 200 : 404, {
      "Content-Type": types[extname(target)] || "application/octet-stream",
      "X-Content-Type-Options": "nosniff",
    });
    res.end(data);
  } catch {
    res.writeHead(500).end();
  }
}).listen(port, "127.0.0.1", () => console.log("http://127.0.0.1:" + port));
