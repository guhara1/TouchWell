// =========================================================
// 간다GO · 사이트 전역 설정
// =========================================================

export const site = {
  brand: "간다GO",
  brandEn: "GANDA GO",
  tagline: "서울 방문형 웰니스 · 생활권 안내",
  // 배포 도메인으로 교체하세요.
  baseUrl: "https://gandago.co.kr",
  locale: "ko_KR",
  lang: "ko",

  phone: "0508-202-4719",
  phoneHref: "tel:0508-202-4719",

  // ▼▼▼ 실제 텔레그램 핸들로 교체하세요 (예: https://t.me/실제아이디) ▼▼▼
  telegram: "https://t.me/gandago",
  telegramBuild: "https://t.me/gandago",     // 웹사이트 제작문의
  telegramPartner: "https://t.me/gandago",   // 제휴문의

  // 대표 이미지 (og:image / schema image 공통)
  ogImage: "/assets/img/og-seoul.svg",
  logo: "/assets/img/logo.svg",
  // 히어로 배경 이미지: 이 경로에 파일만 넣으면 자동 적용(없으면 블랙 그라디언트)
  heroImage: "/assets/img/hero.webp",

  // 요금 (홈 노출)
  pricing: [
    { name: "60분 코스", price: "90,000", dur: "60분", desc: "기본 컨디션·릴렉스 케어", featured: false },
    { name: "90분 코스", price: "150,000", dur: "90분", desc: "아로마 포함 추천 구성", featured: true },
    { name: "120분 코스", price: "180,000", dur: "120분", desc: "전신 집중 프리미엄 케어", featured: false },
  ],
};

// Organization 스키마 (모든 페이지 공통)
export const organization = {
  "@type": "Organization",
  name: site.brand,
  alternateName: site.brandEn,
  url: site.baseUrl + "/",
  logo: site.baseUrl + site.logo,
  image: site.baseUrl + site.ogImage,
  telephone: site.phone,
  areaServed: { "@type": "City", name: "서울특별시" },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: site.phone,
    contactType: "reservations",
    availableLanguage: ["ko"],
  },
  sameAs: [site.telegram],
};
