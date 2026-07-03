// =========================================================
// 간다GO · 페이지 템플릿 렌더러
// 지역 페이지 본문(2,000~2,500자) · 생활권 · 역세권
// =========================================================
import { esc, layout } from "./render.mjs";
import { faqHtml, whwHtml, legalNoticeHtml, relatedHtml, authorityHtml, FAQ_COMMON } from "./blocks.mjs";
import { site } from "../data/site.mjs";

// 공통 예약 전 확인 리스트
const CHECKLIST = [
  { t: "정확한 방문 주소", d: "도로명 주소와 상세 호수까지 확인해야 이동 시간과 방문 가능 여부를 안내할 수 있습니다.", url: "/seoul/check/address/" },
  { t: "건물 출입 방식", d: "공동현관 비밀번호, 경비 안내데스크, 엘리베이터 카드키 여부를 미리 확인합니다.", url: "/seoul/check/building-access/" },
  { t: "호텔·숙소 정책", d: "외부 방문 허용 여부와 객실 출입 규정은 숙소마다 다르므로 예약 전 확인이 필요합니다.", url: "/seoul/check/hotel-policy/" },
  { t: "오피스텔 관리 규정", d: "방문자 등록, 야간 출입 제한, 주차 규정을 확인하면 이동이 매끄럽습니다.", url: "/seoul/check/officetel-rule/" },
  { t: "이동 거리·시간대", d: "지역·예약 시간대·이동 거리에 따라 상담 시 최종 안내됩니다.", url: "/seoul/check/travel-fee/" },
];

function checklistHtml() {
  return `<ul>${CHECKLIST.map(
    (c) => `<li><strong>${esc(c.t)}</strong> — ${esc(c.d)} <a href="${c.url}">자세히</a></li>`
  ).join("")}</ul>`;
}

// 도구: 배열 → "A, B, C" 한국어 나열
const list = (arr) => arr.join(", ");

// ---------- 구(區) 페이지 ----------
export function renderDistrict(g) {
  const title = `${g.name} 출장마사지｜생활권·역세권 방문 안내 · ${site.brand}`;
  const h1 = `${g.name} 출장마사지 · 생활권별 방문 안내`;
  const url = `/seoul/${g.slug}/`;
  const img = g.image?.src || site.ogImage;
  const imgAlt = g.image?.alt || `${g.name} 생활권 방문형 관리 안내 이미지`;

  const breadcrumb = [
    { name: "서울", url: "/seoul/" },
    { name: g.area.name, url: g.area.url },
    { name: g.name, url },
  ];

  const stationLinks = g.stations
    .map((s) => `<a href="${s.url}">${esc(s.name)}</a>`)
    .join(" · ");
  const nearbyLinks = g.nearby
    .map((n) => `<a href="${n.url}">${esc(n.name)}</a>`)
    .join(" · ");

  const inner = `<article class="section article container">
  <p class="eyebrow">${esc(g.area.name)} · 서울</p>
  <h1>${esc(h1)}</h1>
  <p class="lead">${esc(g.lead)}</p>
  <img class="article-hero-img" src="${img}" alt="${esc(imgAlt)}" width="1200" height="630" fetchpriority="high" decoding="async">

  <h2>지역 개요</h2>
  <p>${esc(g.intro)}</p>
  <p>${esc(g.overview)}</p>

  <h2>가까운 생활권과 역세권</h2>
  <p>${g.name}의 대표 생활권은 ${esc(list(g.zones))}입니다. ${esc(g.zoneNote)}</p>
  <p>가까운 역세권으로는 ${stationLinks} 등이 있으며, 역명은 위치를 가늠하는 기준일 뿐 실제 방문 가능 여부는 정확한 주소와 건물 출입 방식까지 함께 확인합니다. 인접 구로는 ${nearbyLinks}가 연결되어, 경계 지역은 이동 거리를 기준으로 더 가까운 생활권에서 안내하기도 합니다.</p>
  <p>대표 행정동은 ${esc(list(g.dongs))} 등이며, 역삼1동·역삼2동처럼 번호로 나뉜 행정동은 대표 행정동으로 묶어 안내해 중복 페이지를 만들지 않습니다.</p>

  <h2>자택·호텔·오피스텔 이용 기준</h2>
  <p>${esc(g.useNote)}</p>
  <p>자택 방문은 도로명 주소와 상세 호수, 공동현관 출입 방식을 확인합니다. 호텔·숙소는 <a href="/seoul/check/hotel-policy/">외부 방문 허용 여부와 객실 출입 규정</a>을 먼저 확인해야 하며, 오피스텔은 <a href="/seoul/check/officetel-rule/">공동현관·엘리베이터·관리 규정·방문 가능 시간대</a>를 확인하면 이동이 매끄럽습니다. 이용 장소별 자세한 기준은 <a href="/seoul/use/home/">자택</a>, <a href="/seoul/use/hotel/">호텔</a>, <a href="/seoul/use/officetel/">오피스텔</a> 안내에서 확인할 수 있습니다.</p>

  <h2>예약 전 확인사항</h2>
  <p>예약 전 아래 항목을 확인하면 방문 안내가 정확해집니다.</p>
  ${checklistHtml()}

  <h2>개인정보 처리와 서비스 운영 기준</h2>
  <p>예약 확인과 연락에 필요한 최소한의 정보만 확인하며, 수집한 정보는 예약 목적 외로 사용하지 않습니다. 처리 기준은 <a href="/seoul/privacy/">개인정보 처리방침</a>과 <a href="/seoul/operations/">운영 기준</a> 페이지에서 확인할 수 있습니다. 요금·이동 기준 등 변동 가능한 정보는 상담 시 최종 안내됩니다.</p>

  ${legalSection()}
</article>

${faqHtml(FAQ_COMMON)}
${relatedHtml(g.related)}
${authorityHtml(["seoulGov"])}
${whwHtml()}`;

  return layout(
    {
      url,
      title,
      description: g.description,
      h1,
      image: img,
      breadcrumb,
      schema: [require_faq(FAQ_COMMON), imageSchema(img, imgAlt)],
      dateModified: g.dateModified || "2026-07-03",
    },
    inner
  );
}

// inline legal (짧은 안내 + 링크)
function legalSection() {
  return `<h2>불법·선정적 서비스 불가 안내</h2>
  <p>간다GO는 건전한 방문형 웰니스·컨디션 관리 안내만 제공합니다. 불법·선정적 서비스는 제공하거나 암시하지 않으며, ‘무조건 가능’, ‘즉시 가능 보장’ 같은 표현도 사용하지 않습니다. 자세한 기준은 <a href="/seoul/legal/">불법·선정적 서비스 불가 안내</a>에서 확인할 수 있습니다.</p>`;
}

// 헬퍼: faq/image 스키마를 pages에서 만들기 위해 render.mjs 함수 재사용
import { faqSchema, imageObjectSchema } from "./render.mjs";
function require_faq(faqs) { return faqSchema(faqs); }
function imageSchema(src, alt) { return imageObjectSchema({ url: src, alt }); }

// ---------- 생활권(권역) 페이지 ----------
export function renderArea(a) {
  const title = `${a.name} 출장마사지｜포함 구·대표 생활권 안내 · ${site.brand}`;
  const h1 = `${a.name} · 생활권별 방문 가능 지역 안내`;
  const url = a.url;
  const img = a.image?.src || site.ogImage;
  const imgAlt = a.image?.alt || `${a.name} 생활권 안내 이미지`;

  const breadcrumb = [
    { name: "서울", url: "/seoul/" },
    { name: a.name, url },
  ];

  const guCards = a.districts
    .map(
      (d) => `<a class="area-card" href="${d.url}">
      <h3>${esc(d.name)}</h3>
      <p>${esc(d.note)}</p>
      <span class="more">지역 안내 보기</span>
    </a>`
    )
    .join("");

  const zoneChips = a.zones
    .map((z) => `<span class="tag">${esc(z)}</span>`)
    .join("");

  const inner = `<article class="section article container">
  <p class="eyebrow">서울 5대 생활권</p>
  <h1>${esc(h1)}</h1>
  <p class="lead">${esc(a.lead)}</p>
  <img class="article-hero-img" src="${img}" alt="${esc(imgAlt)}" width="1200" height="630" fetchpriority="high" decoding="async">

  <h2>${esc(a.name)} 개요</h2>
  <p>${esc(a.intro)}</p>
  <p>${esc(a.overview)}</p>
  <p><strong>대표 생활권</strong></p>
  <div class="tag-row" style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:1.4em">${zoneChips}</div>

  <h2>이 권역의 작성 방향</h2>
  <p>${esc(a.direction)}</p>
</article>

<section class="section-tight">
  <div class="container">
    <div class="section-head"><h2>포함 구 안내</h2><p class="lead">${esc(a.name)}에 포함된 구별 생활권·역세권·이용 장소 기준을 확인할 수 있습니다.</p></div>
    <div class="grid grid-3">${guCards}</div>
  </div>
</section>

<section class="section-tight">
  <div class="container article">
    <h2>자택·호텔·오피스텔 이용 기준</h2>
    <p>${esc(a.name)}은 업무지구·주거지·숙소 인접권이 함께 있어 이용 장소별 확인사항이 다릅니다. 자택은 도로명 주소와 상세 호수, 공동현관 출입 방식을, 호텔·숙소는 <a href="/seoul/check/hotel-policy/">외부 방문 허용 여부와 객실 출입 규정</a>을, 오피스텔은 <a href="/seoul/check/officetel-rule/">공동현관·엘리베이터·관리 규정·방문 가능 시간대</a>를 먼저 확인합니다. 이용 장소별 자세한 기준은 <a href="/seoul/use/home/">자택</a>, <a href="/seoul/use/hotel/">호텔</a>, <a href="/seoul/use/officetel/">오피스텔</a> 안내에서 확인할 수 있습니다.</p>

    <h2>예약 전 확인사항</h2>
    <p>권역 안에서도 위치에 따라 이동 거리와 건물 출입 방식이 다릅니다. 예약 전 아래 항목을 함께 확인하면 방문 안내가 정확해집니다.</p>
    ${checklistHtml()}

    ${legalSection()}
  </div>
</section>

${faqHtml(FAQ_COMMON)}`;

  return layout(
    {
      url,
      title,
      description: a.description,
      h1,
      image: img,
      breadcrumb,
      schema: [require_faq(FAQ_COMMON), imageSchema(img, imgAlt)],
    },
    inner +
      relatedHtml(a.related) +
      authorityHtml(["seoulGov", "seoulData"]) +
      whwHtml()
  );
}

// ---------- 생활권(핵심 생활권) 페이지 ----------
export function renderLife(z) {
  const title = `${z.name} 출장마사지｜생활권·숙소 이용 안내 · ${site.brand}`;
  const h1 = `${z.name} 출장마사지 · 생활권별 예약 안내`;
  const url = z.url;
  const img = z.image?.src || site.ogImage;
  const imgAlt = z.image?.alt || `${z.name} 생활권 안내 이미지`;

  const breadcrumb = [
    { name: "서울", url: "/seoul/" },
    { name: z.guName, url: z.guUrl },
    { name: z.name, url },
  ];

  const inner = `<article class="section article container">
  <p class="eyebrow">${esc(z.guName)} · 핵심 생활권</p>
  <h1>${esc(h1)}</h1>
  <p class="lead">${esc(z.lead)}</p>
  <img class="article-hero-img" src="${img}" alt="${esc(imgAlt)}" width="1200" height="630" fetchpriority="high" decoding="async">

  <h2>지역 개요</h2>
  <p>${esc(z.intro)}</p>
  <p>${esc(z.overview)}</p>

  <h2>가까운 역세권과 인접 지역</h2>
  <p>${esc(z.transit)} 상위 구인 <a href="${z.guUrl}">${esc(z.guName)}</a> 안내에서 인접 생활권과 역세권을 함께 확인할 수 있습니다.</p>

  <h2>자택·호텔·오피스텔 이용 기준</h2>
  <p>${esc(z.useNote)}</p>
  <p>숙소는 <a href="/seoul/check/hotel-policy/">외부 방문·객실 출입 규정</a>을, 오피스텔은 <a href="/seoul/check/officetel-rule/">공동현관·관리 규정·방문 시간대</a>를 먼저 확인합니다.</p>

  <h2>예약 전 확인사항</h2>
  ${checklistHtml()}

  <h2>개인정보 처리와 서비스 운영 기준</h2>
  <p>예약 확인에 필요한 최소 정보만 확인하며, 자세한 내용은 <a href="/seoul/privacy/">개인정보 처리방침</a>과 <a href="/seoul/operations/">운영 기준</a>에서 확인할 수 있습니다.</p>

  ${legalSection()}
</article>

${faqHtml(FAQ_COMMON)}
${relatedHtml(z.related)}
${whwHtml()}`;

  return layout(
    {
      url,
      title,
      description: z.description,
      h1,
      image: img,
      noindex: z.noindex || false,
      breadcrumb,
      schema: [require_faq(FAQ_COMMON), imageSchema(img, imgAlt)],
    },
    inner
  );
}

// ---------- 역세권 페이지 ----------
export function renderStation(s) {
  const title = `${s.name} 출장마사지｜역 주변 생활권 방문 안내 · ${site.brand}`;
  const h1 = `${s.name} 출장마사지 · 역세권 방문 안내`;
  const url = s.url;
  const img = s.image?.src || site.ogImage;
  const imgAlt = s.image?.alt || `${s.name} 역세권 안내 이미지`;

  const breadcrumb = [
    { name: "서울", url: "/seoul/" },
    { name: s.guName, url: s.guUrl },
    { name: s.name, url },
  ];

  const inner = `<article class="section article container">
  <p class="eyebrow">${esc(s.guName)} · 역세권</p>
  <h1>${esc(h1)}</h1>
  <p class="lead">${esc(s.lead)}</p>
  <img class="article-hero-img" src="${img}" alt="${esc(imgAlt)}" width="1200" height="630" fetchpriority="high" decoding="async">

  <h2>역 주변 개요</h2>
  <p>${esc(s.intro)}</p>
  <p>${esc(s.overview)}</p>

  <h2>가까운 구와 생활권</h2>
  <p>${esc(s.nearbyText)} 상위 구인 <a href="${s.guUrl}">${esc(s.guName)}</a> 안내에서 인접 지역과 이용 장소 기준을 함께 확인할 수 있습니다.</p>

  <h2>자택·호텔·오피스텔 이용 기준</h2>
  <p>${esc(s.useNote)}</p>

  <h2>예약 전 확인사항</h2>
  ${checklistHtml()}

  <h2>출구별·노선별 페이지를 만들지 않는 이유</h2>
  <p>${esc(s.name)}이 환승역이더라도 출구별·노선별로 페이지를 나누지 않고 역명 기준 1개 페이지로 관리합니다. 출구·노선별로 거의 같은 내용을 반복하면 중복 페이지가 되어 검색 품질에 도움이 되지 않기 때문입니다. 실제 방문 위치는 정확한 주소와 건물 출입 방식으로 안내하는 것이 정확합니다.</p>

  ${legalSection()}
</article>

${faqHtml(FAQ_COMMON)}
${relatedHtml(s.related)}
${whwHtml()}`;

  return layout(
    {
      url,
      title,
      description: s.description,
      h1,
      image: img,
      noindex: s.noindex || false,
      breadcrumb,
      schema: [require_faq(FAQ_COMMON), imageSchema(img, imgAlt)],
    },
    inner
  );
}

// ---------- 단순 정보 페이지 (운영/개인정보/법적/작성자/이용장소/체크) ----------
export function renderSimple(p) {
  const url = p.url;
  const img = p.image?.src || site.ogImage;
  const breadcrumb = p.breadcrumb || [
    { name: "서울", url: "/seoul/" },
    { name: p.name, url },
  ];
  const inner = `<article class="section article container">
  ${p.eyebrow ? `<p class="eyebrow">${esc(p.eyebrow)}</p>` : ""}
  <h1>${esc(p.h1)}</h1>
  ${p.lead ? `<p class="lead">${esc(p.lead)}</p>` : ""}
  ${p.body}
  ${p.showChecklist ? `<h2>예약 전 확인 체크리스트</h2>\n  <p>방문 안내를 정확히 받으려면 예약 전 아래 항목을 함께 확인하는 것이 좋습니다. 지역·건물 형태에 따라 확인할 항목이 조금씩 다르므로, 자택·호텔·오피스텔 여부를 먼저 알려주시면 필요한 확인사항을 안내해 드립니다.</p>\n  ${checklistHtml()}\n  <p>확인이 끝나면 정확한 방문 주소와 예약 희망 시간대를 기준으로 이동 거리를 안내합니다. 요금은 코스별 기준 금액이며 지역·시간대·이동 거리에 따라 상담 시 최종 확인됩니다. 이용 장소별 기준은 <a href="/seoul/use/home/">자택</a>·<a href="/seoul/use/hotel/">호텔</a>·<a href="/seoul/use/officetel/">오피스텔</a> 안내에서 함께 볼 수 있습니다.</p>` : ""}
  ${p.showLegal ? legalSection() : ""}
</article>
${p.faq ? faqHtml(p.faq) : ""}
${p.related ? relatedHtml(p.related) : ""}
${p.authority ? authorityHtml(p.authority) : ""}
${p.showWhw !== false ? whwHtml() : ""}`;

  return layout(
    {
      url,
      title: p.title,
      description: p.description,
      h1: p.h1,
      image: img,
      noindex: p.noindex || false,
      breadcrumb,
      schema: [p.faq ? require_faq(p.faq) : null].filter(Boolean),
    },
    inner
  );
}
