// =========================================================
// 간다GO · 예약 전 확인 안내 페이지 (renderSimple 소비)
// 주소 · 건물 출입 · 호텔 정책 · 오피스텔 규정 · 이동 · 개인정보 · 운영
// =========================================================

export const checkPages = [
  // 1) 정확한 방문 주소 확인 ------------------------------
  {
    url: "/seoul/check/address/",
    name: "정확한 방문 주소 확인",
    title: "정확한 방문 주소 확인｜예약 전 확인 · 간다GO",
    h1: "정확한 방문 주소 확인 안내",
    eyebrow: "예약 전 확인",
    description: "도로명 주소와 상세 호수까지 확인해야 이동 시간과 방문 가능 여부를 정확히 안내할 수 있습니다.",
    lead: "도로명 주소와 상세 호수까지 확인하면 이동 시간과 방문 가능 여부를 정확히 안내할 수 있습니다.",
    breadcrumb: [
      { name: "서울", url: "/seoul/" },
      { name: "예약 전 확인", url: "/seoul/check/address/" },
      { name: "정확한 방문 주소 확인", url: "/seoul/check/address/" },
    ],
    showLegal: false,
    body: `<h2>주소를 정확히 확인해야 하는 이유</h2>
<p>방문 안내의 시작은 정확한 주소입니다. 역명이나 대략적인 동네 이름만으로는 이동 거리와 방문 가능 여부를 안내하기 어렵습니다. 도로명 주소와 상세 호수까지 확인하면 실제 위치를 정확히 파악해 지체 없이 이동할 수 있습니다.</p>
<ul>
<li><strong>도로명 주소</strong> — 지번보다 위치를 정확히 나타내므로 도로명 주소로 확인합니다.</li>
<li><strong>건물명·동</strong> — 단지나 상가 건물은 건물명과 동까지 확인합니다.</li>
<li><strong>상세 호수</strong> — 층·호수까지 있어야 내부에서 헤매지 않습니다.</li>
<li><strong>주변 표식</strong> — 큰 상점이나 출입구 위치 같은 표식을 함께 전달하면 도움이 됩니다.</li>
</ul>
<h2>역명·동네 이름과의 차이</h2>
<p>역명은 위치를 가늠하는 참고 기준일 뿐, 같은 역도 출구 방향에 따라 실제 위치가 달라집니다. <a href="/seoul/use/station-area/">역세권 주변 이용</a>에서 설명하듯 최종 방문 위치는 도로명 주소로 확정하는 것이 정확합니다. 주소가 확정되면 <a href="/seoul/check/building-access/">건물 출입 방식 확인</a>으로 이어서 준비합니다.</p>
<h2>이용 장소별 주소 확인</h2>
<p><a href="/seoul/use/home/">자택</a>은 동·호수, <a href="/seoul/use/hotel/">호텔·숙소</a>는 객실 층·호수, <a href="/seoul/use/officetel/">오피스텔</a>은 동·층·호수를 확인하면 이동이 매끄럽습니다. 방문 가능 여부는 주소와 예약 조건을 확인한 뒤 안내됩니다.</p>`,
    related: [
      { anchor: "강남 방문 주소 확인 안내", url: "/seoul/gangnam-gu/" },
      { anchor: "역세권 주변 이용 위치 기준", url: "/seoul/use/station-area/" },
      { anchor: "건물 출입 방식 확인 방법", url: "/seoul/check/building-access/" },
      { anchor: "자택 방문 이용 안내", url: "/seoul/use/home/" },
    ],
  },

  // 2) 건물 출입 방식 확인 -------------------------------
  {
    url: "/seoul/check/building-access/",
    name: "건물 출입 방식 확인",
    title: "건물 출입 방식 확인｜예약 전 확인 · 간다GO",
    h1: "건물 출입 방식 확인 안내",
    eyebrow: "예약 전 확인",
    description: "공동현관 비밀번호, 경비 안내데스크, 엘리베이터 카드키 여부를 예약 전에 확인합니다.",
    lead: "공동현관 비밀번호, 경비 안내데스크, 엘리베이터 카드키 여부를 미리 확인하면 편리합니다.",
    breadcrumb: [
      { name: "서울", url: "/seoul/" },
      { name: "예약 전 확인", url: "/seoul/check/address/" },
      { name: "건물 출입 방식 확인", url: "/seoul/check/building-access/" },
    ],
    showLegal: false,
    body: `<h2>건물 출입 방식을 확인하는 이유</h2>
<p>주소가 정확해도 건물 출입 방식을 모르면 현관 앞에서 대기하게 됩니다. 공동현관 비밀번호, 경비 안내데스크 절차, 엘리베이터 카드키 여부를 미리 확인하면 도착 후 바로 이동할 수 있습니다. 건물 유형마다 출입 방식이 다르므로 예약 전 정리해 두는 것이 좋습니다.</p>
<ul>
<li><strong>공동현관</strong> — 비밀번호, 호출 벨, 관리실 연동 여부를 확인합니다.</li>
<li><strong>경비 안내데스크</strong> — 방문 절차와 신분 확인 방식을 파악합니다.</li>
<li><strong>엘리베이터 카드키</strong> — 카드 없이 해당 층으로 이동할 수 있는지 확인합니다.</li>
<li><strong>출입 시간</strong> — 야간에는 출입이 제한되는지 확인합니다.</li>
</ul>
<h2>건물 유형별 차이</h2>
<p>아파트는 공동현관과 경비 안내데스크를 함께 통과하고, 오피스텔은 <a href="/seoul/check/officetel-rule/">관리 규정과 방문자 등록</a> 절차가 더 엄격합니다. 호텔·숙소는 <a href="/seoul/check/hotel-policy/">객실 출입 규정</a>을 별도로 확인해야 합니다. 야간 방문이 예정되어 있으면 <a href="/seoul/use/night/">야간 예약 이용</a> 기준도 함께 확인합니다.</p>
<h2>이용 장소와 함께 보기</h2>
<p>출입 방식은 <a href="/seoul/use/home/">자택</a>, <a href="/seoul/use/officetel/">오피스텔</a>, <a href="/seoul/use/business-district/">업무지구</a>에 따라 달라집니다. 정확한 위치는 <a href="/seoul/check/address/">정확한 방문 주소 확인</a>과 함께 준비하면 방문 안내가 매끄럽습니다.</p>`,
    related: [
      { anchor: "송파 아파트 출입 방식 안내", url: "/seoul/songpa-gu/" },
      { anchor: "오피스텔 관리 규정 확인 방법", url: "/seoul/check/officetel-rule/" },
      { anchor: "업무지구 이용 출입 안내", url: "/seoul/use/business-district/" },
      { anchor: "야간 예약 이용 출입 기준", url: "/seoul/use/night/" },
    ],
  },

  // 3) 호텔·숙소 정책 확인 -------------------------------
  {
    url: "/seoul/check/hotel-policy/",
    name: "호텔·숙소 정책 확인",
    title: "호텔·숙소 정책 확인｜예약 전 확인 · 간다GO",
    h1: "호텔·숙소 정책 확인 안내",
    eyebrow: "예약 전 확인",
    description: "외부 방문 허용 여부와 객실 출입 규정은 숙소마다 달라 예약 전 확인이 필요합니다.",
    lead: "외부 방문 허용 여부와 객실 출입 규정은 숙소마다 다르므로 예약 전 확인이 필요합니다.",
    breadcrumb: [
      { name: "서울", url: "/seoul/" },
      { name: "예약 전 확인", url: "/seoul/check/address/" },
      { name: "호텔·숙소 정책 확인", url: "/seoul/check/hotel-policy/" },
    ],
    showLegal: false,
    body: `<h2>숙소 정책은 왜 미리 확인하나요</h2>
<p>호텔과 숙소는 외부인의 객실 방문을 제한하거나 프런트 등록을 요구하는 곳이 있습니다. 정책은 숙소 등급과 운영 방침에 따라 다르므로, 예약 전에 숙소에 직접 확인하는 것이 가장 정확합니다. 정책이 불명확하면 무리하게 진행하기보다 다른 이용 장소를 검토하는 편이 안전합니다.</p>
<ul>
<li><strong>외부 방문 허용</strong> — 객실 방문을 허용하는지 숙소 정책을 확인합니다.</li>
<li><strong>객실 출입 규정</strong> — 카드키 없이 엘리베이터·객실 층에 진입할 수 있는지 확인합니다.</li>
<li><strong>프런트 정책</strong> — 방문자 등록과 신분 확인 절차를 파악합니다.</li>
<li><strong>객실 위치</strong> — 동·층·호수를 정확히 확인합니다.</li>
</ul>
<h2>예약 전 숙소에 물어볼 것</h2>
<p>숙소 프런트에 외부 방문이 가능한지, 방문자 등록 절차가 있는지 미리 확인하면 현장에서 지체하지 않습니다. 이용 장소별 자세한 기준은 <a href="/seoul/use/hotel/">호텔·숙소 이용</a> 안내에서 확인할 수 있습니다.</p>
<h2>다른 확인 항목과 함께 보기</h2>
<p>숙소 대신 <a href="/seoul/use/home/">자택</a>이나 <a href="/seoul/use/officetel/">오피스텔</a>을 이용하는 경우 확인 항목이 달라집니다. 위치는 <a href="/seoul/check/address/">정확한 방문 주소 확인</a>, 출입은 <a href="/seoul/check/building-access/">건물 출입 방식 확인</a>과 함께 준비하면 좋습니다. 방문 가능 여부는 숙소 정책과 예약 조건 확인 후 안내됩니다.</p>`,
    related: [
      { anchor: "강남역·역삼 호텔 숙소 이용 안내", url: "/seoul/life/gangnam-yeoksam/" },
      { anchor: "마포 숙소 인접권 방문 안내", url: "/seoul/mapo-gu/" },
      { anchor: "호텔·숙소 이용 장소 기준", url: "/seoul/use/hotel/" },
      { anchor: "정확한 방문 주소 확인 방법", url: "/seoul/check/address/" },
    ],
  },

  // 4) 오피스텔 관리 규정 확인 ---------------------------
  {
    url: "/seoul/check/officetel-rule/",
    name: "오피스텔 관리 규정 확인",
    title: "오피스텔 관리 규정 확인｜예약 전 확인 · 간다GO",
    h1: "오피스텔 관리 규정 확인 안내",
    eyebrow: "예약 전 확인",
    description: "방문자 등록, 야간 출입 제한, 주차 규정을 확인하면 오피스텔 방문 이동이 매끄럽습니다.",
    lead: "방문자 등록, 야간 출입 제한, 주차 규정을 확인하면 오피스텔 방문 이동이 매끄럽습니다.",
    breadcrumb: [
      { name: "서울", url: "/seoul/" },
      { name: "예약 전 확인", url: "/seoul/check/address/" },
      { name: "오피스텔 관리 규정 확인", url: "/seoul/check/officetel-rule/" },
    ],
    showLegal: false,
    body: `<h2>오피스텔은 관리 규정을 먼저 확인합니다</h2>
<p>오피스텔은 주거와 업무 기능이 섞여 있어 출입 통제가 비교적 엄격합니다. 공동현관에서 방문자 등록을 요구하거나 엘리베이터가 카드키로 층을 제한하는 건물이 많습니다. 관리 규정과 방문 가능 시간대를 미리 확인하면 현장에서 대기하는 일을 줄일 수 있습니다.</p>
<ul>
<li><strong>방문자 등록</strong> — 관리실에 방문을 미리 알려야 하는지 확인합니다.</li>
<li><strong>공동현관·엘리베이터</strong> — 비밀번호와 카드키 여부를 확인합니다.</li>
<li><strong>야간 출입 제한</strong> — 야간에 출입이 제한되는 시간대를 파악합니다.</li>
<li><strong>주차 규정</strong> — 방문 차량 등록과 주차 가능 여부를 확인합니다.</li>
</ul>
<h2>방문자 등록과 야간 시간대</h2>
<p>관리실이 상주하는 오피스텔은 입주자가 미리 방문을 알려 두면 출입이 매끄럽습니다. 야간에는 출입이 더 엄격해질 수 있어 <a href="/seoul/use/night/">야간 예약 이용</a> 기준을 함께 확인하는 것이 좋습니다. 이용 장소별 자세한 기준은 <a href="/seoul/use/officetel/">오피스텔 이용</a> 안내에서 확인할 수 있습니다.</p>
<h2>다른 확인 항목과 함께 보기</h2>
<p>위치는 <a href="/seoul/check/address/">정확한 방문 주소 확인</a>, 출입은 <a href="/seoul/check/building-access/">건물 출입 방식 확인</a>과 함께 준비합니다. 방문 가능 여부는 관리 규정과 예약 조건 확인 후 안내됩니다.</p>`,
    related: [
      { anchor: "강남 오피스텔 방문자 등록 안내", url: "/seoul/gangnam-gu/" },
      { anchor: "여의도·영등포 오피스텔 이용 안내", url: "/seoul/life/yeouido-yeongdeungpo/" },
      { anchor: "오피스텔 이용 장소 기준", url: "/seoul/use/officetel/" },
      { anchor: "건물 출입 방식 확인 방법", url: "/seoul/check/building-access/" },
    ],
  },

  // 5) 이동 거리·시간대 확인 -----------------------------
  {
    url: "/seoul/check/travel-fee/",
    name: "이동 거리·시간대 확인",
    title: "이동 거리·시간대 확인｜예약 전 확인 · 간다GO",
    h1: "이동 거리·시간대 확인 안내",
    eyebrow: "예약 전 확인",
    description: "지역·예약 시간대·이동 거리에 따라 안내가 달라지므로 상담 시 최종 확인됩니다.",
    lead: "지역과 예약 시간대, 이동 거리에 따라 안내가 달라지므로 상담 시 최종 확인됩니다.",
    breadcrumb: [
      { name: "서울", url: "/seoul/" },
      { name: "예약 전 확인", url: "/seoul/check/address/" },
      { name: "이동 거리·시간대 확인", url: "/seoul/check/travel-fee/" },
    ],
    showLegal: false,
    body: `<h2>이동 거리와 시간대를 확인하는 이유</h2>
<p>같은 서울 안에서도 지역과 시간대에 따라 이동 소요 시간이 크게 달라집니다. 출퇴근 시간대나 야간에는 이동 경로가 달라질 수 있어, 방문지까지의 거리와 예약 시간대를 함께 확인하면 방문 계획을 세우기 쉽습니다. 변동 가능한 정보는 상담 시 최종 안내됩니다.</p>
<ul>
<li><strong>이동 거리</strong> — 방문지까지의 실제 거리와 접근 경로를 확인합니다.</li>
<li><strong>예약 시간대</strong> — 혼잡 시간대인지, 야간인지에 따라 소요 시간이 달라집니다.</li>
<li><strong>지역 특성</strong> — 업무지구·주거지·역세권에 따라 접근성이 다릅니다.</li>
<li><strong>여유 시간</strong> — 이동 시간을 여유 있게 잡으면 안전합니다.</li>
</ul>
<h2>시간대별 확인 요령</h2>
<p>야간 방문은 이동 경로와 소요 시간을 넉넉히 잡는 것이 안전합니다. 야간 출입 절차는 <a href="/seoul/use/night/">야간 예약 이용</a>에서, 역을 기준으로 한 위치 가늠은 <a href="/seoul/use/station-area/">역세권 주변 이용</a>에서 함께 확인할 수 있습니다.</p>
<h2>정확한 안내를 위한 준비</h2>
<p>이동 안내를 정확히 하려면 <a href="/seoul/check/address/">정확한 방문 주소</a>가 먼저 확정되어야 합니다. 요금·이동 기준 등 변동 가능한 정보는 과장 없이 상담 시 최종 안내됩니다.</p>`,
    related: [
      { anchor: "강남역·역삼 이동 거리 확인 안내", url: "/seoul/life/gangnam-yeoksam/" },
      { anchor: "홍대·합정 이동 시간대 안내", url: "/seoul/life/hongdae-hapjeong/" },
      { anchor: "역세권 주변 이용 위치 기준", url: "/seoul/use/station-area/" },
      { anchor: "야간 예약 이용 안내", url: "/seoul/use/night/" },
    ],
  },

  // 6) 개인정보 확인 안내 --------------------------------
  {
    url: "/seoul/check/privacy/",
    name: "개인정보 확인 안내",
    title: "개인정보 확인 안내｜예약 전 확인 · 간다GO",
    h1: "개인정보 확인 안내",
    eyebrow: "예약 전 확인",
    description: "예약 확인과 연락에 필요한 최소한의 정보만 확인하며 처리 기준을 안내합니다.",
    lead: "예약 확인과 연락에 필요한 최소한의 정보만 확인하며, 처리 기준을 투명하게 안내합니다.",
    breadcrumb: [
      { name: "서울", url: "/seoul/" },
      { name: "예약 전 확인", url: "/seoul/check/address/" },
      { name: "개인정보 확인 안내", url: "/seoul/check/privacy/" },
    ],
    showLegal: false,
    authority: ["pipc"],
    body: `<h2>어떤 정보를 확인하나요</h2>
<p>간다GO는 예약 확인과 연락에 필요한 최소한의 정보만 확인합니다. 방문 주소와 연락 방법처럼 예약을 안내하는 데 반드시 필요한 정보에 한정하며, 수집한 정보는 예약 목적 외로 사용하지 않습니다. 자세한 처리 기준은 <a href="/seoul/privacy/">개인정보 처리방침</a>에서 확인할 수 있습니다.</p>
<ul>
<li><strong>최소 수집</strong> — 예약 확인과 연락에 필요한 정보만 확인합니다.</li>
<li><strong>목적 제한</strong> — 수집한 정보는 예약 목적 외로 사용하지 않습니다.</li>
<li><strong>안전한 관리</strong> — 확인한 정보는 안내 목적이 끝나면 필요 이상으로 보관하지 않습니다.</li>
<li><strong>확인 요청</strong> — 처리 내용에 대한 문의는 언제든 확인할 수 있습니다.</li>
</ul>
<h2>처리 기준을 확인하는 방법</h2>
<p>개인정보 처리의 구체적인 항목과 보관 기준은 <a href="/seoul/privacy/">개인정보 처리방침</a> 페이지에 정리되어 있습니다. 개인정보 보호와 관련한 일반 기준은 개인정보보호위원회 공식 안내를 함께 참고할 수 있습니다.</p>
<h2>다른 확인 항목과 함께 보기</h2>
<p>예약 전에는 <a href="/seoul/check/address/">정확한 방문 주소</a>와 <a href="/seoul/check/building-access/">건물 출입 방식</a>을 함께 확인하면 안내가 매끄럽습니다. 서비스 운영 기준은 <a href="/seoul/check/service-policy/">서비스 운영 기준 확인</a>에서 확인할 수 있습니다.</p>`,
    related: [
      { anchor: "개인정보 처리방침 전문 보기", url: "/seoul/privacy/" },
      { anchor: "서비스 운영 기준 확인 안내", url: "/seoul/check/service-policy/" },
      { anchor: "정확한 방문 주소 확인 방법", url: "/seoul/check/address/" },
      { anchor: "건물 출입 방식 확인 안내", url: "/seoul/check/building-access/" },
    ],
  },

  // 7) 서비스 운영 기준 확인 -----------------------------
  {
    url: "/seoul/check/service-policy/",
    name: "서비스 운영 기준 확인",
    title: "서비스 운영 기준 확인｜예약 전 확인 · 간다GO",
    h1: "서비스 운영 기준 확인 안내",
    eyebrow: "예약 전 확인",
    description: "간다GO의 운영 기준과 건전한 방문형 웰니스 안내 원칙을 예약 전에 확인할 수 있습니다.",
    lead: "간다GO의 운영 기준과 건전한 방문형 웰니스 안내 원칙을 예약 전에 확인할 수 있습니다.",
    breadcrumb: [
      { name: "서울", url: "/seoul/" },
      { name: "예약 전 확인", url: "/seoul/check/address/" },
      { name: "서비스 운영 기준 확인", url: "/seoul/check/service-policy/" },
    ],
    showLegal: true,
    authority: ["kca"],
    body: `<h2>서비스 운영 기준이란</h2>
<p>간다GO는 서울 지역 방문형 웰니스·컨디션 관리 안내만 제공합니다. 운영 기준은 예약 안내, 정보 확인, 개인정보 처리, 건전한 서비스 원칙을 포함하며, 과장이나 허위 표현 없이 사실만 안내하는 것을 목표로 합니다. 자세한 내용은 <a href="/seoul/operations/">운영 기준</a> 페이지에 정리되어 있습니다.</p>
<ul>
<li><strong>정보 안내</strong> — 지역·이용 장소·확인 항목을 사실 그대로 안내합니다.</li>
<li><strong>변동 정보</strong> — 요금·이동 기준 등 변동 가능한 정보는 상담 시 최종 안내됩니다.</li>
<li><strong>건전한 원칙</strong> — 불법·선정적 서비스는 제공하거나 암시하지 않습니다.</li>
<li><strong>소비자 안내</strong> — 소비자 상담이 필요하면 공식 창구를 참고할 수 있습니다.</li>
</ul>
<h2>불법·선정적 서비스를 다루지 않습니다</h2>
<p>간다GO는 건전한 방문형 웰니스 안내만 제공하며, 불법·선정적 서비스는 제공하거나 안내하지 않습니다. 관련 원칙은 <a href="/seoul/legal/">불법·선정적 서비스 불가 안내</a> 페이지에서 확인할 수 있습니다. 소비자 상담이 필요한 경우 한국소비자원 공식 창구를 참고할 수 있습니다.</p>
<h2>다른 확인 항목과 함께 보기</h2>
<p>개인정보 처리 기준은 <a href="/seoul/check/privacy/">개인정보 확인 안내</a>에서, 예약 전 위치와 출입 확인은 <a href="/seoul/check/address/">정확한 방문 주소 확인</a>과 <a href="/seoul/check/building-access/">건물 출입 방식 확인</a>에서 확인할 수 있습니다.</p>`,
    related: [
      { anchor: "운영 기준 전문 보기", url: "/seoul/operations/" },
      { anchor: "불법·선정적 서비스 불가 안내", url: "/seoul/legal/" },
      { anchor: "개인정보 확인 안내 보기", url: "/seoul/check/privacy/" },
      { anchor: "정확한 방문 주소 확인 방법", url: "/seoul/check/address/" },
    ],
  },
];
