// =========================================================
// 간다GO · 이용 장소 기준 안내 페이지 (renderSimple 소비)
// 자택 · 호텔 · 오피스텔 · 업무지구 · 역세권 · 야간
// =========================================================

export const usePages = [
  // 1) 자택 이용 -----------------------------------------
  {
    url: "/seoul/use/home/",
    name: "자택 이용",
    title: "자택 이용｜서울 방문 안내 · 간다GO",
    h1: "자택 방문 이용 안내",
    eyebrow: "이용 장소",
    description: "자택 방문 전 도로명 주소·상세 호수·공동현관 출입·경비 안내데스크 확인 방법을 정리했습니다.",
    lead: "자택 방문은 정확한 주소와 공동현관 출입 방식을 미리 확인하면 이동과 안내가 매끄러워집니다.",
    breadcrumb: [
      { name: "서울", url: "/seoul/" },
      { name: "이용 장소", url: "/seoul/use/home/" },
      { name: "자택 이용", url: "/seoul/use/home/" },
    ],
    showLegal: true,
    body: `<h2>자택 방문 전 확인하는 기본 정보</h2>
<p>자택 방문은 이용 장소 중 가장 확인 항목이 단순한 편이지만, 정확한 위치와 출입 방식을 미리 정리해 두면 방문 안내가 훨씬 빨라집니다. 아파트·빌라·단독주택은 건물 구조가 다르므로, 상담 시 아래 정보를 함께 전달하면 이동 시간과 방문 가능 여부를 정확히 안내할 수 있습니다.</p>
<ul>
<li><strong>도로명 주소</strong> — 지번 주소보다 도로명 주소가 위치를 정확히 나타냅니다. 건물명이 있으면 함께 확인합니다.</li>
<li><strong>상세 호수</strong> — 동·호수까지 확인해야 공동주택 내부에서 헤매지 않습니다.</li>
<li><strong>공동현관 출입</strong> — 비밀번호, 호출 방식, 카드키 여부를 미리 확인합니다.</li>
<li><strong>경비 안내데스크</strong> — 경비실이나 안내데스크가 있는 단지는 방문 절차를 미리 파악합니다.</li>
</ul>
<h2>아파트·빌라·단독주택별 차이</h2>
<p>대단지 아파트는 공동현관과 경비 안내데스크를 함께 통과하는 경우가 많아, 방문 절차를 미리 확인하면 지체 없이 이동할 수 있습니다. 빌라·다세대 주택은 공동현관 비밀번호나 호출 벨을 확인하는 것이 중요하며, 단독주택은 정문 위치와 주차 가능 여부를 함께 살피면 좋습니다. 정확한 위치 확인은 <a href="/seoul/check/address/">정확한 방문 주소 확인</a>에서, 출입 방식은 <a href="/seoul/check/building-access/">건물 출입 방식 확인</a>에서 자세히 안내합니다.</p>
<h2>다른 이용 장소와 함께 보기</h2>
<p>같은 지역이라도 자택 외에 <a href="/seoul/use/hotel/">호텔·숙소</a>, <a href="/seoul/use/officetel/">오피스텔</a>, <a href="/seoul/use/business-district/">업무지구</a>에서 이용하는 경우 확인 항목이 달라집니다. 예약 시간대에 따라서는 <a href="/seoul/use/night/">야간 예약 이용</a> 기준도 함께 확인하면 방문 계획을 세우기 쉽습니다. 방문 가능 여부는 실제 주소와 예약 조건 확인 후 안내됩니다.</p>`,
    related: [
      { anchor: "강남 자택 방문 전 확인사항", url: "/seoul/gangnam-gu/" },
      { anchor: "송파 아파트 단지 이용 안내", url: "/seoul/songpa-gu/" },
      { anchor: "정확한 방문 주소 확인 방법", url: "/seoul/check/address/" },
      { anchor: "건물 출입 방식 확인 안내", url: "/seoul/check/building-access/" },
    ],
  },

  // 2) 호텔·숙소 이용 ------------------------------------
  {
    url: "/seoul/use/hotel/",
    name: "호텔·숙소 이용",
    title: "호텔·숙소 이용｜서울 방문 안내 · 간다GO",
    h1: "호텔·숙소 방문 이용 안내",
    eyebrow: "이용 장소",
    description: "호텔·숙소는 외부 방문 허용 여부와 객실 출입·프런트 정책을 예약 전에 확인해야 합니다.",
    lead: "호텔·숙소는 외부 방문 허용 여부와 객실 출입 규정이 숙소마다 달라 예약 전 확인이 필요합니다.",
    breadcrumb: [
      { name: "서울", url: "/seoul/" },
      { name: "이용 장소", url: "/seoul/use/home/" },
      { name: "호텔·숙소 이용", url: "/seoul/use/hotel/" },
    ],
    showLegal: true,
    authority: ["visitSeoul"],
    body: `<h2>호텔·숙소 정책은 왜 먼저 확인하나요</h2>
<p>호텔과 숙소는 외부인의 객실 방문을 제한하거나 프런트 등록을 요구하는 곳이 있습니다. 정책은 숙소 등급과 운영 방침에 따라 다르므로, 예약 전에 숙소에 직접 확인하는 것이 가장 정확합니다. 관광 숙소가 밀집한 지역은 서울 관광 안내를 참고하면 숙소 유형을 가늠하는 데 도움이 됩니다.</p>
<ul>
<li><strong>외부 방문 허용 여부</strong> — 객실 방문을 허용하는지 숙소 정책을 먼저 확인합니다.</li>
<li><strong>객실 출입 규정</strong> — 카드키 없이 엘리베이터나 객실 층에 진입할 수 있는지 확인합니다.</li>
<li><strong>프런트 정책</strong> — 방문자 등록, 신분 확인, 안내 절차가 있는지 파악합니다.</li>
<li><strong>객실 위치</strong> — 동·층·호수를 정확히 확인하면 이동이 매끄럽습니다.</li>
</ul>
<h2>예약 전 숙소에 확인하면 좋은 것</h2>
<p>숙소 프런트에 외부 방문이 가능한지, 방문자 등록 절차가 있는지 미리 물어보면 현장에서 지체하지 않습니다. 정책이 불명확하면 무리하게 진행하기보다 다른 이용 장소를 검토하는 편이 안전합니다. 자세한 항목은 <a href="/seoul/check/hotel-policy/">호텔·숙소 정책 확인</a>에서 정리하고 있습니다.</p>
<h2>다른 이용 장소와 함께 보기</h2>
<p>숙소 대신 <a href="/seoul/use/home/">자택</a>이나 <a href="/seoul/use/officetel/">오피스텔</a>을 이용하는 경우 확인 항목이 달라집니다. 관광·업무로 방문한 지역이라면 <a href="/seoul/use/station-area/">역세권 주변 이용</a>에서 위치를 가늠하는 방법도 함께 확인할 수 있습니다. 방문 가능 여부는 숙소 정책과 예약 조건 확인 후 안내됩니다.</p>`,
    related: [
      { anchor: "강남역·역삼 호텔 숙소 이용 전 확인", url: "/seoul/life/gangnam-yeoksam/" },
      { anchor: "마포 숙소 인접권 방문 안내", url: "/seoul/mapo-gu/" },
      { anchor: "용산 숙소 이용 기준 안내", url: "/seoul/yongsan-gu/" },
      { anchor: "호텔·숙소 정책 확인 방법", url: "/seoul/check/hotel-policy/" },
    ],
  },

  // 3) 오피스텔 이용 -------------------------------------
  {
    url: "/seoul/use/officetel/",
    name: "오피스텔 이용",
    title: "오피스텔 이용｜서울 방문 안내 · 간다GO",
    h1: "오피스텔 방문 이용 안내",
    eyebrow: "이용 장소",
    description: "오피스텔은 공동현관·엘리베이터 카드키·관리 규정·방문자 등록·방문 가능 시간대를 확인합니다.",
    lead: "오피스텔은 공동현관과 엘리베이터 카드키, 관리 규정, 방문 가능 시간대를 미리 확인해야 합니다.",
    breadcrumb: [
      { name: "서울", url: "/seoul/" },
      { name: "이용 장소", url: "/seoul/use/home/" },
      { name: "오피스텔 이용", url: "/seoul/use/officetel/" },
    ],
    showLegal: true,
    body: `<h2>오피스텔이 자택·호텔과 다른 점</h2>
<p>오피스텔은 주거와 업무 기능이 섞여 있어 출입 통제가 비교적 엄격한 편입니다. 공동현관에서 방문자 등록을 요구하거나, 엘리베이터가 카드키로 층을 제한하는 건물이 많습니다. 관리 규정과 방문 가능 시간대를 미리 확인하면 현장에서 대기하는 일을 줄일 수 있습니다.</p>
<ul>
<li><strong>공동현관</strong> — 비밀번호, 호출 방식, 관리실 연동 여부를 확인합니다.</li>
<li><strong>엘리베이터 카드키</strong> — 카드 없이 해당 층으로 이동할 수 있는지 확인합니다.</li>
<li><strong>관리 규정</strong> — 방문자 등록, 신분 확인, 출입 대장 작성 여부를 파악합니다.</li>
<li><strong>방문 가능 시간대</strong> — 야간에는 출입이 제한되는 건물이 있어 시간대를 확인합니다.</li>
</ul>
<h2>방문자 등록과 관리실 안내</h2>
<p>관리실이 상주하는 오피스텔은 방문자 등록 절차가 있는 경우가 많습니다. 사전에 입주자가 관리실에 방문을 알려 두면 출입이 매끄럽습니다. 야간 시간대에는 출입이 제한되기도 하므로 <a href="/seoul/use/night/">야간 예약 이용</a> 기준도 함께 확인하는 것이 좋습니다. 자세한 항목은 <a href="/seoul/check/officetel-rule/">오피스텔 관리 규정 확인</a>에서 정리하고 있습니다.</p>
<h2>다른 이용 장소와 함께 보기</h2>
<p>오피스텔 대신 <a href="/seoul/use/home/">자택</a>이나 <a href="/seoul/use/hotel/">호텔·숙소</a>를 이용하는 경우 확인 항목이 달라집니다. 업무 목적으로 방문하는 지역이라면 <a href="/seoul/use/business-district/">업무지구 이용</a> 기준도 함께 확인할 수 있습니다. 방문 가능 여부는 관리 규정과 예약 조건 확인 후 안내됩니다.</p>`,
    related: [
      { anchor: "강남 오피스텔 방문자 등록 안내", url: "/seoul/gangnam-gu/" },
      { anchor: "여의도·영등포 오피스텔 이용 안내", url: "/seoul/life/yeouido-yeongdeungpo/" },
      { anchor: "송파 오피스텔 관리 규정 확인", url: "/seoul/songpa-gu/" },
      { anchor: "오피스텔 관리 규정 확인 방법", url: "/seoul/check/officetel-rule/" },
    ],
  },

  // 4) 업무지구 이용 -------------------------------------
  {
    url: "/seoul/use/business-district/",
    name: "업무지구 이용",
    title: "업무지구 이용｜서울 방문 안내 · 간다GO",
    h1: "업무지구 방문 이용 안내",
    eyebrow: "이용 장소",
    description: "업무지구는 오피스 건물 출입 방식과 야간 방문 기준, 주차 여부를 예약 전에 확인합니다.",
    lead: "업무지구는 오피스 건물 출입 방식과 야간 방문 기준, 주차 여부를 미리 확인하면 편리합니다.",
    breadcrumb: [
      { name: "서울", url: "/seoul/" },
      { name: "이용 장소", url: "/seoul/use/home/" },
      { name: "업무지구 이용", url: "/seoul/use/business-district/" },
    ],
    showLegal: true,
    body: `<h2>오피스 건물 출입 방식</h2>
<p>강남, 여의도, 종로 같은 업무지구의 오피스 건물은 로비 안내데스크와 스피드게이트로 출입을 통제하는 곳이 많습니다. 근무 시간에는 방문증 발급이 수월하지만, 업무 시간이 지나면 출입 절차가 달라질 수 있습니다. 건물 관리 방침을 미리 확인하면 로비에서 대기하는 시간을 줄일 수 있습니다.</p>
<ul>
<li><strong>로비 안내데스크</strong> — 방문증 발급 절차와 신분 확인 방식을 확인합니다.</li>
<li><strong>스피드게이트</strong> — 출입 카드 없이 통과할 수 있는지, 안내 동행이 필요한지 확인합니다.</li>
<li><strong>야간 방문 기준</strong> — 업무 시간 이후에는 별도 출입 절차가 적용되는지 확인합니다.</li>
<li><strong>주차</strong> — 방문 차량 등록과 주차 가능 여부를 미리 파악합니다.</li>
</ul>
<h2>야간 방문과 주차 확인</h2>
<p>업무 시간이 지난 오피스 건물은 특정 출입구만 열어 두거나 경비 안내를 거쳐야 하는 경우가 있습니다. 야간 방문이 예정되어 있다면 <a href="/seoul/use/night/">야간 예약 이용</a> 기준을 함께 확인하는 것이 좋습니다. 주차는 건물마다 방문 차량 정책이 다르므로 사전에 확인하면 이동이 매끄럽습니다.</p>
<h2>다른 이용 장소와 함께 보기</h2>
<p>업무지구 인근에서 <a href="/seoul/use/officetel/">오피스텔</a>이나 <a href="/seoul/use/hotel/">호텔·숙소</a>를 이용하는 경우 확인 항목이 달라집니다. 역과 가까운 위치라면 <a href="/seoul/use/station-area/">역세권 주변 이용</a> 안내에서 위치를 가늠하는 방법을 함께 확인할 수 있습니다. 방문 가능 여부는 건물 출입 방침과 예약 조건 확인 후 안내됩니다.</p>`,
    related: [
      { anchor: "여의도·영등포 업무지구 방문 안내", url: "/seoul/life/yeouido-yeongdeungpo/" },
      { anchor: "강남 오피스 건물 출입 안내", url: "/seoul/gangnam-gu/" },
      { anchor: "건물 출입 방식 확인 방법", url: "/seoul/check/building-access/" },
      { anchor: "이동 거리·시간대 확인 안내", url: "/seoul/check/travel-fee/" },
    ],
  },

  // 5) 역세권 주변 이용 ----------------------------------
  {
    url: "/seoul/use/station-area/",
    name: "역세권 주변 이용",
    title: "역세권 주변 이용｜서울 방문 안내 · 간다GO",
    h1: "역세권 주변 방문 이용 안내",
    eyebrow: "이용 장소",
    description: "역명은 위치를 가늠하는 기준일 뿐, 실제 방문은 정확한 주소와 이동 거리를 확인해야 합니다.",
    lead: "역명은 위치를 가늠하는 기준이며, 실제 방문은 정확한 주소와 이동 거리를 함께 확인합니다.",
    breadcrumb: [
      { name: "서울", url: "/seoul/" },
      { name: "이용 장소", url: "/seoul/use/home/" },
      { name: "역세권 주변 이용", url: "/seoul/use/station-area/" },
    ],
    showLegal: true,
    body: `<h2>역명은 위치를 가늠하는 기준입니다</h2>
<p>지하철역 이름은 지역을 설명할 때 편리한 기준이지만, 같은 역이라도 출구 방향에 따라 실제 위치와 이동 거리가 크게 달라집니다. 그래서 간다GO는 역세권을 위치를 가늠하는 참고 기준으로만 사용하고, 실제 방문은 정확한 도로명 주소와 건물 출입 방식으로 확인합니다.</p>
<ul>
<li><strong>역 주변 위치</strong> — 어느 역과 가까운지로 대략의 지역을 파악합니다.</li>
<li><strong>출구 방향</strong> — 같은 역도 출구에 따라 이동 거리가 달라집니다.</li>
<li><strong>이동 거리</strong> — 역에서 실제 방문지까지의 거리와 시간대를 확인합니다.</li>
<li><strong>정확한 주소</strong> — 최종 방문 위치는 도로명 주소로 확정합니다.</li>
</ul>
<h2>출구별·노선별 페이지를 만들지 않는 이유</h2>
<p>환승역이더라도 출구별·노선별로 페이지를 나누면 거의 같은 내용이 반복되어 검색 품질에 도움이 되지 않습니다. 그래서 역명 기준으로만 위치를 안내하고, 실제 방문 위치는 <a href="/seoul/check/address/">정확한 방문 주소 확인</a>과 <a href="/seoul/check/building-access/">건물 출입 방식 확인</a>으로 안내하는 것이 정확합니다.</p>
<h2>다른 이용 장소와 함께 보기</h2>
<p>역 주변에서 <a href="/seoul/use/hotel/">호텔·숙소</a>나 <a href="/seoul/use/officetel/">오피스텔</a>, <a href="/seoul/use/business-district/">업무지구</a>를 이용하는 경우 확인 항목이 달라집니다. 이동 거리와 시간대는 <a href="/seoul/check/travel-fee/">이동 거리·시간대 확인</a>에서 함께 확인할 수 있습니다.</p>`,
    related: [
      { anchor: "강남역·역삼 역세권 방문 안내", url: "/seoul/life/gangnam-yeoksam/" },
      { anchor: "홍대·합정 역세권 이용 안내", url: "/seoul/life/hongdae-hapjeong/" },
      { anchor: "정확한 방문 주소 확인 방법", url: "/seoul/check/address/" },
      { anchor: "이동 거리·시간대 확인 안내", url: "/seoul/check/travel-fee/" },
    ],
  },

  // 6) 야간 예약 이용 ------------------------------------
  {
    url: "/seoul/use/night/",
    name: "야간 예약 이용",
    title: "야간 예약 이용｜서울 방문 안내 · 간다GO",
    h1: "야간 예약 방문 이용 안내",
    eyebrow: "이용 장소",
    description: "야간에는 건물 출입 제한과 방문 가능 시간대, 안전한 이동 기준을 미리 확인해야 합니다.",
    lead: "야간 예약은 건물 출입 제한과 방문 가능 시간대, 안전한 이동 기준을 함께 확인해야 합니다.",
    breadcrumb: [
      { name: "서울", url: "/seoul/" },
      { name: "이용 장소", url: "/seoul/use/home/" },
      { name: "야간 예약 이용", url: "/seoul/use/night/" },
    ],
    showLegal: true,
    body: `<h2>야간에는 출입 제한을 먼저 확인합니다</h2>
<p>야간 시간대에는 아파트 공동현관, 오피스텔 관리실, 오피스 건물 로비의 출입 절차가 낮과 달라지는 경우가 많습니다. 특정 출입구만 열어 두거나 경비 안내를 거쳐야 하는 건물이 있어, 방문 가능 시간대를 미리 확인하면 현장에서 대기하는 일을 줄일 수 있습니다.</p>
<ul>
<li><strong>야간 출입 제한</strong> — 공동현관·관리실·로비의 야간 출입 절차를 확인합니다.</li>
<li><strong>방문 가능 시간대</strong> — 건물이나 숙소가 허용하는 방문 시간대를 파악합니다.</li>
<li><strong>안전한 이동</strong> — 야간 이동 경로와 소요 시간을 여유 있게 계획합니다.</li>
<li><strong>연락 가능 여부</strong> — 도착 시 연락할 방법을 미리 정해 둡니다.</li>
</ul>
<h2>이용 장소별 야간 기준</h2>
<p>오피스텔은 <a href="/seoul/use/officetel/">관리 규정과 방문 가능 시간대</a>가 야간에 더 엄격할 수 있고, 업무지구는 <a href="/seoul/use/business-district/">야간 방문 기준</a>이 별도로 적용되기도 합니다. 숙소는 <a href="/seoul/use/hotel/">외부 방문 정책</a>을 야간에도 그대로 적용하므로 예약 전 확인이 필요합니다.</p>
<h2>안전한 이동과 예약 안내</h2>
<p>야간 이동은 시간대와 거리를 여유 있게 잡는 것이 안전합니다. 이동 거리와 시간대는 <a href="/seoul/check/travel-fee/">이동 거리·시간대 확인</a>에서 함께 확인할 수 있으며, 방문 가능 여부는 실제 주소와 예약 조건, 건물 출입 방침을 확인한 뒤 안내됩니다.</p>`,
    related: [
      { anchor: "강남 야간 방문 출입 기준 안내", url: "/seoul/gangnam-gu/" },
      { anchor: "홍대·합정 야간 이용 안내", url: "/seoul/life/hongdae-hapjeong/" },
      { anchor: "이동 거리·시간대 확인 방법", url: "/seoul/check/travel-fee/" },
      { anchor: "건물 출입 방식 확인 안내", url: "/seoul/check/building-access/" },
    ],
  },
];
