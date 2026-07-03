// =========================================================
// 간다GO · 렌더 라이브러리
// 정적 HTML 생성 · Schema(JSON-LD) · 공통 레이아웃
// =========================================================
import { site, organization } from "../data/site.mjs";

export const esc = (s = "") =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export const abs = (path) => (path.startsWith("http") ? path : site.baseUrl + path);

// 80자 이내 강제(초과 시 잘라 경고)
export function clampDesc(desc, label = "") {
  const d = String(desc || "").trim();
  if ([...d].length > 80) {
    console.warn(`⚠️  description 80자 초과(${[...d].length}자): ${label} → "${d}"`);
    return [...d].slice(0, 80).join("");
  }
  return d;
}

// ---------- JSON-LD ----------
function jsonld(obj) {
  return `<script type="application/ld+json">${JSON.stringify(obj)}</script>`;
}

export function breadcrumbSchema(trail) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: abs(t.url),
    })),
  };
}

export function webPageSchema({ url, title, description, image, datePublished, dateModified }) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": abs(url) + "#webpage",
    url: abs(url),
    name: title,
    description,
    inLanguage: "ko",
    isPartOf: { "@type": "WebSite", name: site.brand, url: site.baseUrl + "/" },
    primaryImageOfPage: image ? { "@type": "ImageObject", url: abs(image) } : undefined,
    datePublished,
    dateModified,
    publisher: { "@type": "Organization", name: site.brand, url: site.baseUrl + "/" },
  };
}

export function faqSchema(faqs) {
  if (!faqs || !faqs.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function imageObjectSchema({ url, alt, caption }) {
  return {
    "@context": "https://schema.org",
    "@type": "ImageObject",
    contentUrl: abs(url),
    url: abs(url),
    caption: caption || alt,
    description: alt,
  };
}

// ---------- Breadcrumb UI ----------
export function breadcrumbHtml(trail) {
  return `<nav class="breadcrumb" aria-label="위치 경로"><div class="container"><ol>${trail
    .map((t, i) =>
      i === trail.length - 1
        ? `<li><span aria-current="page">${esc(t.name)}</span></li>`
        : `<li><a href="${esc(t.url)}">${esc(t.name)}</a></li>`
    )
    .join("")}</ol></div></nav>`;
}

// ---------- Header ----------
const MAIN_NAV = [
  { label: "서울 홈", url: "/seoul/" },
  { label: "생활권", url: "/seoul/#areas" },
  { label: "구별 안내", url: "/seoul/#districts" },
  { label: "지하철역", url: "/seoul/#stations" },
  { label: "이용 장소", url: "/seoul/use/home/" },
  { label: "예약 전 확인", url: "/seoul/check/address/" },
  { label: "운영 기준", url: "/seoul/operations/" },
  { label: "문의하기", url: "/seoul/contact/" },
];

function header() {
  return `<header class="site-header">
  <div class="container">
    <a class="brand" href="/seoul/"><b>${site.brand}</b><span>서울 출장마사지 안내</span></a>
    <nav class="nav" aria-label="주요 메뉴">
      ${MAIN_NAV.slice(0, 6).map((n) => `<a href="${n.url}">${n.label}</a>`).join("")}
    </nav>
    <a class="btn-primary header-cta" href="${site.phoneHref}">전화 예약 ${site.phone}</a>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="m-nav" onclick="var n=document.getElementById('m-nav');var o=n.hasAttribute('hidden');o?n.removeAttribute('hidden'):n.setAttribute('hidden','');this.setAttribute('aria-expanded',o)">메뉴</button>
  </div>
</header>
<div class="mobile-nav" id="m-nav" hidden>
  <ul>${MAIN_NAV.map((n) => `<li><a href="${n.url}">${n.label}</a></li>`).join("")}</ul>
</div>`;
}

// ---------- Footer ----------
const FOOTER_LINKS = {
  지역: [
    { label: "5대 생활권", url: "/seoul/#areas" },
    { label: "25개 구 안내", url: "/seoul/#districts" },
    { label: "주요 역세권", url: "/seoul/#stations" },
    { label: "이용 장소", url: "/seoul/use/home/" },
  ],
  안내: [
    { label: "예약 전 확인", url: "/seoul/check/address/" },
    { label: "운영 기준", url: "/seoul/operations/" },
    { label: "작성자·검수자", url: "/seoul/editorial/" },
    { label: "문의하기", url: "/seoul/contact/" },
  ],
};

function footer() {
  return `<footer class="site-footer">
  <div class="container">
    <div class="footer-top">
      <div class="footer-brand">
        <a class="brand" href="/seoul/"><b>${site.brand}</b></a>
        <p>서울 25개 구와 5대 생활권을 기준으로 자택·호텔·오피스텔 방문 전 확인사항을 정리한 지역 안내 사이트입니다.</p>
        <div class="footer-cta">
          <a class="btn-orange" href="${site.telegramBuild}" target="_blank" rel="noopener nofollow">💬 웹사이트 제작문의</a>
          <a class="btn-orange" href="${site.telegramPartner}" target="_blank" rel="noopener nofollow">🤝 제휴문의</a>
        </div>
        <div class="footer-biz">
          <p><b>상호</b> ${site.brand} &nbsp;·&nbsp; <b>전화예약</b> <a href="${site.phoneHref}">${site.phone}</a></p>
        </div>
      </div>
      ${Object.entries(FOOTER_LINKS)
        .map(
          ([title, links]) => `<div class="footer-col">
        <h4>${title}</h4>
        <ul>${links.map((l) => `<li><a href="${l.url}">${l.label}</a></li>`).join("")}</ul>
      </div>`
        )
        .join("")}
    </div>
    <div class="footer-bottom">
      <span>© ${"2026"} ${site.brand}. 서울 방문형 웰니스 지역 안내.</span>
      <nav aria-label="정책">
        <a href="/seoul/privacy/">개인정보 처리방침</a>
        <a href="/seoul/legal/">불법·선정적 서비스 불가 안내</a>
        <a href="/seoul/sitemap/">사이트맵</a>
      </nav>
    </div>
  </div>
</footer>`;
}

// ---------- Mobile sticky CTA ----------
function stickyCta() {
  return `<div class="mobile-sticky-cta">
    <a class="btn-primary" href="${site.phoneHref}">전화 예약</a>
    <a class="btn-secondary" href="${site.telegram}" target="_blank" rel="noopener nofollow">텔레그램 문의</a>
  </div>`;
}

// ---------- Page shell ----------
// opts: { url, title, description, h1, image, noindex, breadcrumb, schema:[], datePublished, dateModified, bodyClass }
export function layout(opts, innerHtml) {
  const {
    url,
    title,
    description,
    image = site.ogImage,
    noindex = false,
    breadcrumb = [],
    schema = [],
    datePublished = "2026-07-01",
    dateModified = "2026-07-03",
  } = opts;

  const desc = clampDesc(description, url);
  const canonical = abs(url);
  const ogImg = abs(image);

  const graph = [];
  graph.push(webPageSchema({ url, title, description: desc, image, datePublished, dateModified }));
  graph.push(organization);
  if (breadcrumb.length) graph.push(breadcrumbSchema(breadcrumb));
  schema.filter(Boolean).forEach((s) => graph.push(s));

  const robots = noindex
    ? "noindex,follow"
    : "index,follow,max-image-preview:large,max-snippet:-1";

  return `<!doctype html>
<html lang="${site.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="${robots}">
<link rel="canonical" href="${esc(canonical)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(site.brand)}">
<meta property="og:locale" content="${site.locale}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${esc(canonical)}">
<meta property="og:image" content="${esc(ogImg)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${esc(ogImg)}">
<meta name="theme-color" content="#050506">
<meta name="format-detection" content="telephone=yes">
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>
<link rel="stylesheet" as="style" crossorigin href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<link rel="preload" as="image" href="${esc(abs(opts.preloadImage || image))}">
<link rel="stylesheet" href="/assets/css/tokens.css">
<link rel="stylesheet" href="/assets/css/main.css">
${graph.map(jsonld).join("\n")}
</head>
<body${opts.bodyClass ? ` class="${opts.bodyClass}"` : ""}>
${header()}
${breadcrumb.length ? breadcrumbHtml(breadcrumb) : ""}
<main id="main">
${innerHtml}
</main>
${footer()}
${stickyCta()}
</body>
</html>`;
}
