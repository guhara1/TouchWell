// =========================================================
// 간다GO · 서울 메인(홈) 페이지
// =========================================================
import { esc, layout, abs } from "./render.mjs";
import { site } from "../data/site.mjs";
import { areas } from "../data/areas.mjs";
import { districts } from "../data/districts/index.mjs";
import { LIFE, STATION, lifeUrl, stationUrl, guUrl } from "../data/registry.mjs";
import { faqHtml, whwHtml, legalNoticeHtml, relatedHtml, authorityHtml, FAQ_COMMON } from "./blocks.mjs";

// 홈 화면에 강조할 핵심 생활권/역세권
const FEATURED_LIFE = [
  "gangnam-yeoksam", "jamsil-songpa", "hongdae-hapjeong", "yeouido-yeongdeungpo",
  "seongsu-wangsimni", "yongsan-seoul-station", "hannam-itaewon", "mokdong-yangcheon",
  "sillim-seoul-univ", "kondae-gwangjin", "myeongdong-euljiro", "yeonsinnae-eunpyeong",
];
const FEATURED_STATION = [
  "gangnam-station", "jamsil-station", "hongik-univ-station", "yeouido-station",
  "seongsu-station", "seoul-station", "sadang-station", "kondae-station",
  "wangsimni-station", "gasan-digital-station", "mokdong-station", "nowon-station",
];

// 롱테일 내부링크 앵커 (스펙 12 준수)
const LONGTAIL = [
  { anchor: "강남역·역삼 호텔 숙소 이용 전 확인", url: lifeUrl("gangnam-yeoksam") },
  { anchor: "잠실·송파 오피스텔 공동현관 확인", url: lifeUrl("jamsil-songpa") },
  { anchor: "홍대·합정 숙소 인접 생활권 보기", url: lifeUrl("hongdae-hapjeong") },
  { anchor: "여의도·영등포 업무지구 예약 기준", url: lifeUrl("yeouido-yeongdeungpo") },
  { anchor: "성수·왕십리 오피스텔 이용 안내", url: lifeUrl("seongsu-wangsimni") },
  { anchor: "마곡·발산 업무지구 방문 주소 확인", url: lifeUrl("magok-balsan") },
  { anchor: "서울역·용산 호텔 이용 전 확인", url: lifeUrl("yongsan-seoul-station") },
  { anchor: "연신내·은평 외곽 이동 기준 보기", url: lifeUrl("yeonsinnae-eunpyeong") },
  { anchor: "목동·양천 주거 생활권 예약 안내", url: lifeUrl("mokdong-yangcheon") },
  { anchor: "불법·선정적 서비스 불가 안내", url: "/seoul/legal/" },
];

const USE_PLACES = [
  { name: "자택 방문", url: "/seoul/use/home/", note: "도로명 주소·공동현관 출입 방식 확인" },
  { name: "호텔·숙소", url: "/seoul/use/hotel/", note: "외부 방문 허용·객실 출입 규정 확인" },
  { name: "오피스텔", url: "/seoul/use/officetel/", note: "공동현관·관리 규정·방문 시간대 확인" },
  { name: "업무지구", url: "/seoul/use/business-district/", note: "건물 출입·야간 방문 기준 확인" },
  { name: "역세권 주변", url: "/seoul/use/station-area/", note: "역 주변 위치·이동 거리 기준 확인" },
  { name: "야간 예약", url: "/seoul/use/night/", note: "야간 출입 제한·방문 가능 시간 확인" },
];

export function renderHome() {
  const url = "/seoul/";
  const title = "서울 출장마사지｜강남·잠실·홍대·여의도·성수 홈타이 지역 안내";
  const description = "간다GO 서울 출장마사지·홈타이 안내. 강남·잠실·홍대·여의도·성수 생활권별 방문 기준을 정리했습니다.";
  const h1 = "서울 출장마사지 · 생활권별 방문 가능 지역 안내";
  const img = site.ogImage;

  const areaCards = areas
    .map(
      (a) => `<a class="area-card" href="${a.url}">
      <h3>${esc(a.name)}</h3>
      <p>${esc(a.districts.map((d) => d.name).join(" · "))}</p>
      <div class="tag-row">${a.zones.slice(0, 3).map((z) => `<span class="tag">${esc(z)}</span>`).join("")}</div>
      <span class="more">권역 안내 보기</span>
    </a>`
    )
    .join("");

  const guCols = (() => {
    const cols = [[], [], [], []];
    districts.forEach((d, i) => cols[i % 4].push(d));
    return cols
      .map(
        (col) =>
          `<ul class="link-list">${col
            .map((d) => `<li><a href="${guUrl(d.slug)}">${esc(d.name)}</a></li>`)
            .join("")}</ul>`
      )
      .join("");
  })();

  const lifeChips = FEATURED_LIFE.map(
    (s) => `<a class="chip" href="${lifeUrl(s)}">${esc(LIFE[s].name)}</a>`
  ).join("");
  const stationChips = FEATURED_STATION.map(
    (s) => `<a class="chip" href="${stationUrl(s)}">${esc(STATION[s].name)}</a>`
  ).join("");

  const priceCards = site.pricing
    .map(
      (p) => `<div class="premium-card price-card${p.featured ? " featured" : ""}">
      ${p.featured ? `<span class="badge">추천</span>` : ""}
      <h3>${esc(p.name)}</h3>
      <div class="price-amount">${esc(p.price)}<small>원</small></div>
      <div class="price-dur">${esc(p.dur)}</div>
      <p class="price-desc">${esc(p.desc)}</p>
      <a class="${p.featured ? "btn-orange" : "btn-secondary"} btn-block" href="${site.phoneHref}">예약 문의</a>
    </div>`
    )
    .join("");

  const useCards = USE_PLACES.map(
    (u) => `<a class="area-card link-card" href="${u.url}"><h3>${esc(u.name)}</h3><p>${esc(u.note)}</p><span class="more">이용 기준 보기</span></a>`
  ).join("");

  // ItemList 스키마 (구 목록) — 내부 탐색 보조
  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "서울 25개 구 안내",
    itemListElement: districts.map((d, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: `${d.name} 출장마사지 안내`,
      url: abs(guUrl(d.slug)),
    })),
  };

  const faqSchemaObj = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_COMMON.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const inner = `<section class="hero"${site.heroImage ? ` style="--hero-image:url('${site.heroImage}')"` : ""}>
  ${site.heroImage ? `<div class="hero__bg" role="presentation"></div>` : ""}
  <div class="container">
    <p class="eyebrow">${esc(site.brand)} · 서울 방문형 웰니스 지역 안내</p>
    <h1>${esc(h1)}</h1>
    <p class="lead">서울 25개 구와 5대 생활권을 기준으로 강남·잠실·홍대·여의도·성수 등 주요 생활권과 자택·호텔·오피스텔 이용 기준을 안내합니다. 지역명 반복 대신, 실제 위치를 찾는 지도처럼 구성했습니다.</p>
    <div class="hero-actions">
      <a class="btn-primary" href="${site.phoneHref}">전화 예약 ${site.phone}</a>
      <a class="btn-secondary" href="${site.telegram}" target="_blank" rel="noopener nofollow">텔레그램 문의</a>
    </div>
    <div class="hero-meta">
      <span><b>상호</b> ${esc(site.brand)}</span>
      <span><b>전화예약</b> ${esc(site.phone)}</span>
      <span><b>안내 지역</b> 서울 전역 · 25개 구</span>
    </div>
  </div>
</section>

<section class="section" id="areas">
  <div class="container">
    <div class="section-head"><p class="eyebrow">5대 생활권</p><h2>서울을 5대 생활권으로 나눠 안내합니다</h2><p class="lead">같은 구 안에서도 업무지구·주거지·숙소 인접권의 성격이 다릅니다. 먼저 생활권으로 큰 위치를 잡고 구·역세권으로 좁혀 보세요.</p></div>
    <div class="grid grid-3">${areaCards}</div>
  </div>
</section>

<section class="section bg-soft" id="districts">
  <div class="container">
    <div class="section-head"><p class="eyebrow">25개 구 안내</p><h2>구별 생활권·역세권·이용 장소 기준</h2><p class="lead">각 구 페이지에서 대표 생활권, 가까운 역세권, 자택·호텔·오피스텔 이용 기준과 예약 전 확인사항을 확인할 수 있습니다.</p></div>
    <div class="grid grid-4">${guCols}</div>
  </div>
</section>

<section class="section" id="life">
  <div class="container">
    <div class="section-head"><p class="eyebrow">핵심 생활권</p><h2>방문 수요가 많은 생활권부터 확인하세요</h2></div>
    <div class="chip-cloud">${lifeChips}</div>
  </div>
</section>

<section class="section bg-soft" id="stations">
  <div class="container">
    <div class="section-head"><p class="eyebrow">주요 역세권</p><h2>역명 기준으로 위치를 가늠하세요</h2><p class="lead">역명은 위치 설명에 도움이 되지만, 실제 방문 가능 여부는 정확한 주소와 건물 출입 방식까지 함께 확인합니다. 환승역도 역명 기준 1개 페이지로 관리합니다.</p></div>
    <div class="chip-cloud">${stationChips}</div>
  </div>
</section>

<section class="section" id="use">
  <div class="container">
    <div class="section-head"><p class="eyebrow">이용 장소</p><h2>자택·호텔·오피스텔·업무지구 이용 기준</h2></div>
    <div class="grid grid-3">${useCards}</div>
  </div>
</section>

<section class="section bg-soft" id="pricing">
  <div class="container">
    <div class="section-head center"><p class="eyebrow">이용 코스와 요금</p><h2>이용 코스와 요금 살펴보기</h2><p class="lead">60·90·120분 코스별 기준 요금이며, 추가 비용 없이 있는 그대로 안내해 드립니다.</p></div>
    <div class="price-grid">${priceCards}</div>
    <p class="text-center muted" style="margin-top:22px;font-size:.92rem">지역·예약 시간대·이동 거리에 따라 상담 시 최종 확인됩니다. <a href="/seoul/check/travel-fee/">상세 요금 안내 보기 →</a></p>
  </div>
</section>

<section class="section" id="check">
  <div class="container">
    <div class="section-head"><p class="eyebrow">예약 전 확인</p><h2>예약 전, 이 항목을 먼저 확인하세요</h2></div>
    <div class="grid grid-2">
      <a class="area-card link-card" href="/seoul/check/address/"><h3>정확한 방문 주소</h3><p>도로명 주소와 상세 호수까지 확인해야 이동 시간과 방문 가능 여부를 안내할 수 있습니다.</p></a>
      <a class="area-card link-card" href="/seoul/check/building-access/"><h3>건물 출입 방식</h3><p>공동현관 비밀번호, 경비 안내데스크, 엘리베이터 카드키 여부를 미리 확인합니다.</p></a>
      <a class="area-card link-card" href="/seoul/check/hotel-policy/"><h3>호텔·숙소 정책</h3><p>외부 방문 허용 여부와 객실 출입 규정은 숙소마다 다르므로 예약 전 확인이 필요합니다.</p></a>
      <a class="area-card link-card" href="/seoul/check/officetel-rule/"><h3>오피스텔 관리 규정</h3><p>공동현관, 엘리베이터, 관리 규정, 방문 가능 시간대를 확인하면 이동이 매끄럽습니다.</p></a>
    </div>
  </div>
</section>`;

  const body =
    inner +
    relatedHtml(LONGTAIL, "롱테일 내부링크 · 관련 안내 보기") +
    faqHtml(FAQ_COMMON) +
    authorityHtml(["seoulGov", "seoulData", "pipc"]) +
    legalNoticeHtml() +
    whwHtml();

  return layout(
    {
      url,
      title,
      description,
      h1,
      image: img,
      preloadImage: site.heroImage || img,
      breadcrumb: [{ name: "서울", url: "/seoul/" }],
      schema: [itemListSchema, faqSchemaObj],
    },
    body
  );
}
