// =========================================================
// 간다GO · 재사용 콘텐츠 블록
// Who/How/Why · FAQ · 불법 안내 · 관련 링크 · 권위 외부링크
// =========================================================
import { esc } from "./render.mjs";

// ---------- Who / How / Why (모든 주요 페이지 하단) ----------
export const WHW = {
  who: "이 콘텐츠는 서울 지역 방문형 웰니스 서비스 이용 전, 사용자가 위치·건물 출입·숙소 정책·예약 기준을 확인할 수 있도록 작성되었습니다. 작성자는 서울 25개 구와 주요 생활권 구조를 기준으로 지역 페이지를 관리하며, 변경되는 행정·교통·숙소 관련 정보는 주기적으로 검토합니다.",
  how: "서울시 공식 자치구 정보, 행정동 기준, 생활권 구조, 실제 예약 전 확인 항목, 개인정보 처리 기준, 불법·선정적 서비스 불가 원칙을 바탕으로 작성합니다. AI 보조 도구를 사용할 수 있으나, 최종 문구는 사람이 검수하고 중복·과장·허위 표현을 제거합니다.",
  why: "이 페이지의 목적은 검색 순위 조작이 아니라, 서울에서 자택·호텔·오피스텔·업무지구 이용 전 필요한 확인사항을 이해하기 쉽게 안내하는 것입니다. 제공하지 않는 서비스나 불법·선정적 내용을 암시하지 않으며, 방문 가능 여부는 실제 주소와 예약 조건 확인 후 안내합니다.",
};

export function whwHtml() {
  return `<section class="section-tight" aria-labelledby="whw-h">
  <div class="container">
    <h2 id="whw-h">Who, How, Why</h2>
    <div class="whw">
      <article class="premium-card"><h3>Who · 누가</h3><p>${esc(WHW.who)}</p></article>
      <article class="premium-card"><h3>How · 어떻게</h3><p>${esc(WHW.how)}</p></article>
      <article class="premium-card"><h3>Why · 왜</h3><p>${esc(WHW.why)}</p></article>
    </div>
  </div>
</section>`;
}

// ---------- 공통 FAQ ----------
export const FAQ_COMMON = [
  { q: "서울 전 지역 방문이 가능한가요?", a: "실제 방문 주소, 가까운 생활권, 예약 가능 시간, 이동 기준을 확인한 뒤 안내합니다." },
  { q: "구별로 찾는 것과 생활권으로 찾는 것 중 무엇이 좋나요?", a: "서울은 같은 구 안에서도 업무지구, 주거지, 숙소 인접권이 다르므로 구와 생활권을 함께 확인하는 것이 좋습니다." },
  { q: "지하철역 기준으로도 찾을 수 있나요?", a: "역명은 위치 설명에 도움이 되지만, 실제 방문 가능 여부는 주소와 건물 출입 방식까지 함께 확인해야 합니다." },
  { q: "환승역은 노선별 페이지를 따로 만드나요?", a: "아니요. 환승역도 역명 기준 1개 페이지로 관리해 중복 페이지를 줄입니다." },
  { q: "호텔이나 숙소에서도 이용할 수 있나요?", a: "숙소 정책과 객실 출입 가능 여부를 먼저 확인해야 합니다." },
  { q: "오피스텔은 어떤 점을 확인해야 하나요?", a: "공동현관, 엘리베이터, 관리 규정, 방문 가능 시간대를 확인해야 합니다." },
  { q: "개인정보는 어떻게 처리하나요?", a: "예약 확인과 연락에 필요한 최소 정보만 확인하며, 개인정보 처리방침 페이지로 연결합니다." },
  { q: "불법·선정적 서비스도 가능한가요?", a: "불법·선정적 서비스는 제공하거나 안내하지 않습니다." },
];

export function faqHtml(faqs = FAQ_COMMON, heading = "자주 묻는 질문") {
  return `<section class="section-tight" aria-labelledby="faq-h">
  <div class="container">
    <h2 id="faq-h">${esc(heading)}</h2>
    <div class="faq">
      ${faqs
        .map(
          (f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`
        )
        .join("")}
    </div>
  </div>
</section>`;
}

// ---------- 불법·선정적 서비스 불가 안내 ----------
export function legalNoticeHtml() {
  return `<section class="section-tight" aria-labelledby="legal-h">
  <div class="container">
    <div class="callout warn">
      <h2 id="legal-h" style="margin-bottom:.4em">불법·선정적 서비스 불가 안내</h2>
      <p style="margin:0">간다GO는 건전한 방문형 웰니스·컨디션 관리 안내만 제공합니다. 불법·선정적 서비스는 제공하거나 암시하지 않으며, 관련 문의에는 응대하지 않습니다. 자세한 기준은 <a href="/seoul/legal/">불법·선정적 서비스 불가 안내</a> 페이지에서 확인할 수 있습니다.</p>
    </div>
  </div>
</section>`;
}

// ---------- 관련 지역 보기 (롱테일 내부링크 칩) ----------
export function relatedHtml(links, heading = "관련 지역 보기") {
  if (!links || !links.length) return "";
  return `<section class="section-tight" aria-labelledby="rel-h">
  <div class="container">
    <h2 id="rel-h">${esc(heading)}</h2>
    <div class="chip-cloud">
      ${links.map((l) => `<a class="chip" href="${esc(l.url)}">${esc(l.anchor)}</a>`).join("")}
    </div>
  </div>
</section>`;
}

// ---------- 권위 있는 외부 링크 (공식·신뢰 출처만) ----------
export const AUTHORITY = {
  seoulGov: { url: "https://www.seoul.go.kr/seoul/autonomy.do", label: "서울시 자치구 공식 안내" },
  seoulData: { url: "https://data.seoul.go.kr/", label: "서울 열린데이터광장" },
  visitSeoul: { url: "https://www.visitseoul.net/", label: "Visit Seoul 관광 안내" },
  pipc: { url: "https://www.pipc.go.kr/", label: "개인정보보호위원회" },
  kca: { url: "https://www.kca.go.kr/", label: "한국소비자원 1372 상담" },
  googleSearch: { url: "https://developers.google.com/search/docs/essentials", label: "Google Search Essentials" },
};

export function authorityHtml(keys, heading = "참고 · 공식 출처") {
  const items = keys.map((k) => AUTHORITY[k]).filter(Boolean);
  if (!items.length) return "";
  return `<section class="section-tight" aria-labelledby="auth-h">
  <div class="container">
    <h2 id="auth-h">${esc(heading)}</h2>
    <ul class="link-list" style="max-width:640px">
      ${items
        .map(
          (i) =>
            `<li style="border:0;padding:0"><a href="${esc(i.url)}" target="_blank" rel="noopener nofollow">${esc(i.label)}</a></li>`
        )
        .join("")}
    </ul>
    <p class="muted" style="font-size:.86rem;margin-top:12px">외부 링크는 지역·개인정보·소비자 안내·검색 정책 확인용 공식 출처로만 연결합니다.</p>
  </div>
</section>`;
}
