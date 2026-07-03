// =========================================================
// 간다GO · 정적 사이트 빌드
//   node build.mjs   →  루트에 정적 HTML 생성
// =========================================================
import { mkdir, writeFile, rm, cp, access } from "node:fs/promises";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import path from "node:path";

import { site } from "./src/data/site.mjs";
import { areas } from "./src/data/areas.mjs";
import { districts } from "./src/data/districts/index.mjs";
import { life } from "./src/data/life.mjs";
import { stations } from "./src/data/stations.mjs";
import { usePages } from "./src/data/static/use.mjs";
import { checkPages } from "./src/data/static/check.mjs";
import { trustPages } from "./src/data/static/trust.mjs";

import { renderHome } from "./src/lib/home.mjs";
import { renderArea, renderDistrict, renderLife, renderStation, renderSimple } from "./src/lib/pages.mjs";
import { abs } from "./src/lib/render.mjs";

const ROOT = dirname(fileURLToPath(import.meta.url));
const OUT = ROOT; // 루트에 바로 생성(정적 호스팅 기준)

// 히어로 배경 이미지가 실제로 있을 때만 연결(없으면 블랙 그라디언트)
const heroFile = site.heroImage ? site.heroImage.replace(/^\//, "") : "";
const heroExists = heroFile
  ? await access(path.join(ROOT, heroFile)).then(() => true).catch(() => false)
  : false;
if (!heroExists) site.heroImage = null;
console.log(`  · 히어로 이미지: ${heroExists ? heroFile + " 적용" : "미첨부 → 블랙 그라디언트"}`);

const written = [];      // { url, noindex }
async function emit(url, html, { noindex = false } = {}) {
  const rel = url.endsWith("/") ? `${url}index.html` : `${url}.html`;
  const file = path.join(OUT, rel);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html, "utf8");
  written.push({ url, noindex });
}

// ---------- 페이지 생성 ----------
console.log("▶ 페이지 생성 중…");

// 홈
await emit("/seoul/", renderHome());

// 루트 → /seoul/ 리다이렉트
await emit(
  "/",
  `<!doctype html><html lang="ko"><head><meta charset="utf-8">
<title>간다GO · 서울 출장마사지 지역 안내</title>
<link rel="canonical" href="${abs("/seoul/")}">
<meta http-equiv="refresh" content="0; url=/seoul/">
<meta name="robots" content="noindex,follow">
<script>location.replace("/seoul/")</script></head>
<body>서울 안내 페이지로 이동합니다. <a href="/seoul/">/seoul/</a></body></html>`,
  { noindex: true }
);

// 5대 생활권
for (const a of areas) await emit(a.url, renderArea(a));

// 25개 구
for (const g of districts) await emit(`/seoul/${g.slug}/`, renderDistrict(g));

// 핵심 생활권
for (const z of life) await emit(z.url, renderLife(z), { noindex: !!z.noindex });

// 역세권
for (const s of stations) await emit(s.url, renderStation(s), { noindex: !!s.noindex });

// 이용 장소 · 예약 전 확인 (예약 체크리스트 + 공통 FAQ로 실질 콘텐츠 보강)
import { FAQ_COMMON } from "./src/lib/blocks.mjs";
for (const p of [...usePages, ...checkPages])
  await emit(p.url, renderSimple({ ...p, showChecklist: true, faq: p.faq || FAQ_COMMON }), { noindex: !!p.noindex });

// 신뢰 페이지(운영/작성자/개인정보/법적/문의)
for (const p of trustPages)
  await emit(p.url, renderSimple(p), { noindex: !!p.noindex });

// ---------- 사이트맵(HTML) ----------
const groups = [
  { title: "서울 홈", items: [{ name: "서울 출장마사지 지역 안내", url: "/seoul/" }] },
  { title: "5대 생활권", items: areas.map((a) => ({ name: a.name, url: a.url })) },
  { title: "25개 구", items: districts.map((g) => ({ name: g.name, url: `/seoul/${g.slug}/` })) },
  { title: "핵심 생활권", items: life.map((z) => ({ name: z.name, url: z.url })) },
  { title: "주요 역세권", items: stations.map((s) => ({ name: s.name, url: s.url })) },
  { title: "이용 장소", items: usePages.map((p) => ({ name: p.name, url: p.url })) },
  { title: "예약 전 확인", items: checkPages.map((p) => ({ name: p.name, url: p.url })) },
  { title: "운영·정책", items: trustPages.map((p) => ({ name: p.name, url: p.url })) },
];
const sitemapBody = groups
  .map(
    (g) => `<h2>${g.title}</h2><ul class="link-list" style="max-width:640px">${g.items
      .map((i) => `<li><a href="${i.url}">${i.name}</a></li>`)
      .join("")}</ul>`
  )
  .join("\n");
await emit(
  "/seoul/sitemap/",
  renderSimple({
    url: "/seoul/sitemap/",
    name: "사이트맵",
    eyebrow: "사이트맵",
    title: "사이트맵 · 간다GO",
    h1: "사이트맵",
    description: "간다GO 서울 지역 안내 전체 페이지를 생활권·구·역세권·이용 안내별로 정리했습니다.",
    lead: "서울 홈부터 생활권, 구, 역세권, 이용 안내까지 전체 페이지를 한눈에 볼 수 있습니다.",
    breadcrumb: [{ name: "서울", url: "/seoul/" }, { name: "사이트맵", url: "/seoul/sitemap/" }],
    body: sitemapBody,
    showWhw: false,
  })
);

// ---------- 404 ----------
await emit(
  "/404",
  renderSimple({
    url: "/404",
    name: "페이지를 찾을 수 없습니다",
    title: "404 · 간다GO",
    h1: "페이지를 찾을 수 없습니다",
    description: "요청하신 페이지를 찾을 수 없습니다. 서울 지역 안내 홈에서 원하는 지역을 찾아보세요.",
    lead: "주소가 바뀌었거나 존재하지 않는 페이지입니다.",
    body: `<p><a class="btn-primary" href="/seoul/">서울 지역 안내 홈으로</a></p>`,
    noindex: true,
    showWhw: false,
  }),
  { noindex: true }
);

// ---------- sitemap.xml (색인 대상만) ----------
const indexable = written.filter((w) => !w.noindex);
const lastmod = "2026-07-03";
const xmlUrls = indexable
  .map(
    (w) => `  <url>
    <loc>${abs(w.url)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${w.url === "/seoul/" ? "1.0" : "0.7"}</priority>
    <image:image>
      <image:loc>${abs(site.ogImage)}</image:loc>
      <image:title>간다GO 서울 방문형 웰니스 지역 안내</image:title>
    </image:image>
  </url>`
  )
  .join("\n");
await writeFile(
  path.join(OUT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${xmlUrls}
</urlset>
`,
  "utf8"
);

// ---------- robots.txt ----------
await writeFile(
  path.join(OUT, "robots.txt"),
  `User-agent: *
Allow: /

Sitemap: ${abs("/sitemap.xml")}
`,
  "utf8"
);

console.log(`✔ 완료: ${written.length}개 페이지, 색인 대상 ${indexable.length}개`);
console.log(`  · sitemap.xml (${indexable.length} URL) · robots.txt 생성`);
