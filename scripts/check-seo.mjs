// =========================================================
// 간다GO · SEO 자체 점검
//   node scripts/check-seo.mjs
// 검사: description 80자 이내 · 중복 title/description ·
//       내부링크 깨짐 · 색인 페이지 본문 2,000자 이상
// =========================================================
import { readFile, readdir, stat } from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    if (e.name === ".git" || e.name === "node_modules" || e.name === "src" || e.name === "scripts") continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (e.name.endsWith(".html")) out.push(p);
  }
  return out;
}

const files = await walk(ROOT);
const pages = [];
for (const f of files) {
  const html = await readFile(f, "utf8");
  const url = "/" + path.relative(ROOT, f).replace(/index\.html$/, "").replace(/\\/g, "/");
  const title = (html.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || "";
  const desc = (html.match(/<meta name="description" content="([\s\S]*?)"/) || [])[1] || "";
  const noindex = /name="robots" content="noindex/.test(html);
  const text = html.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<style[\s\S]*?<\/style>/g, "").replace(/<[^>]+>/g, " ");
  const links = [...html.matchAll(/href="(\/[^"#]*)"/g)].map((m) => m[1]);
  pages.push({ f, url, title, desc, noindex, textLen: text.replace(/\s+/g, "").length, links });
}

let errors = 0, warns = 0;
const err = (m) => { console.error("✗ " + m); errors++; };
const warn = (m) => { console.warn("⚠ " + m); warns++; };

// 1. description ≤80 (noindex 리다이렉트 페이지는 예외)
for (const p of pages) {
  const len = [...p.desc].length;
  if (!p.desc) { if (!p.noindex) err(`description 없음: ${p.url}`); }
  else if (len > 80) err(`description ${len}자(>80): ${p.url} → "${p.desc}"`);
}

// 2. 중복 title / description
const seenT = new Map(), seenD = new Map();
for (const p of pages) {
  if (p.noindex) continue;
  if (seenT.has(p.title)) warn(`중복 title: ${p.url} == ${seenT.get(p.title)}`);
  else seenT.set(p.title, p.url);
  if (seenD.has(p.desc)) warn(`중복 description: ${p.url} == ${seenD.get(p.desc)}`);
  else seenD.set(p.desc, p.url);
}

// 3. 내부링크 깨짐
const urlSet = new Set(pages.map((p) => p.url));
const known = (u) => {
  if (u.startsWith("/assets/") || u === "/sitemap.xml" || u === "/robots.txt") return true;
  const norm = u.endsWith("/") ? u : u + "/";
  return urlSet.has(u) || urlSet.has(norm) || urlSet.has(u.replace(/\/$/, ""));
};
for (const p of pages) {
  for (const l of p.links) {
    if (!known(l)) warn(`내부링크 확인 필요: ${p.url} → ${l}`);
  }
}

// 4. 색인 페이지 본문 길이 (정책/내비 페이지는 간결해도 정상 → 예외)
const LEN_EXEMPT = ["/", "/seoul/privacy/", "/seoul/legal/", "/seoul/contact/", "/seoul/editorial/", "/seoul/sitemap/", "/seoul/operations/"];
for (const p of pages) {
  if (p.noindex) continue;
  if (LEN_EXEMPT.includes(p.url)) continue;
  if (p.textLen < 2000) warn(`본문 ${p.textLen}자(<2000, 색인): ${p.url}`);
}

console.log(`\n── 점검 완료: ${pages.length}개 페이지 · 오류 ${errors} · 경고 ${warns}`);
process.exit(errors ? 1 : 0);
