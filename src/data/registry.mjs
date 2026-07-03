// =========================================================
// 간다GO · 슬러그/URL 레지스트리 (내부링크 무결성 보장)
// =========================================================

// 25개 구: slug → 이름
export const GU = {
  "gangnam-gu": "강남구", "seocho-gu": "서초구", "songpa-gu": "송파구", "gangdong-gu": "강동구",
  "yeongdeungpo-gu": "영등포구", "guro-gu": "구로구", "geumcheon-gu": "금천구", "gwanak-gu": "관악구",
  "dongjak-gu": "동작구", "yangcheon-gu": "양천구", "gangseo-gu": "강서구",
  "mapo-gu": "마포구", "seodaemun-gu": "서대문구", "eunpyeong-gu": "은평구",
  "seongdong-gu": "성동구", "gwangjin-gu": "광진구", "dongdaemun-gu": "동대문구", "jungnang-gu": "중랑구",
  "nowon-gu": "노원구", "dobong-gu": "도봉구", "gangbuk-gu": "강북구", "seongbuk-gu": "성북구",
  "jongno-gu": "종로구", "jung-gu": "중구", "yongsan-gu": "용산구",
};

// 5대 생활권(권역)
export const AREA = {
  "gangnam-southeast": "강남·동남권",
  "southwest": "서남권",
  "northwest": "서북권",
  "northeast": "동북권",
  "central": "도심·중부권",
};

// 역세권: slug → { name, gu(slug) }
export const STATION = {
  "gangnam-station": { name: "강남역", gu: "gangnam-gu" },
  "yeoksam-station": { name: "역삼역", gu: "gangnam-gu" },
  "seolleung-station": { name: "선릉역", gu: "gangnam-gu" },
  "samseong-station": { name: "삼성역", gu: "gangnam-gu" },
  "jamsil-station": { name: "잠실역", gu: "songpa-gu" },
  "munjeong-station": { name: "문정역", gu: "songpa-gu" },
  "hongik-univ-station": { name: "홍대입구역", gu: "mapo-gu" },
  "hapjeong-station": { name: "합정역", gu: "mapo-gu" },
  "gongdeok-station": { name: "공덕역", gu: "mapo-gu" },
  "yeouido-station": { name: "여의도역", gu: "yeongdeungpo-gu" },
  "yeongdeungpo-station": { name: "영등포역", gu: "yeongdeungpo-gu" },
  "dangsan-station": { name: "당산역", gu: "yeongdeungpo-gu" },
  "seongsu-station": { name: "성수역", gu: "seongdong-gu" },
  "wangsimni-station": { name: "왕십리역", gu: "seongdong-gu" },
  "kondae-station": { name: "건대입구역", gu: "gwangjin-gu" },
  "seoul-station": { name: "서울역", gu: "yongsan-gu" },
  "yongsan-station": { name: "용산역", gu: "yongsan-gu" },
  "sadang-station": { name: "사당역", gu: "dongjak-gu" },
  "sillim-station": { name: "신림역", gu: "gwanak-gu" },
  "gasan-digital-station": { name: "가산디지털단지역", gu: "geumcheon-gu" },
  "guro-digital-station": { name: "구로디지털단지역", gu: "guro-gu" },
  "magok-station": { name: "마곡역", gu: "gangseo-gu" },
  "balsan-station": { name: "발산역", gu: "gangseo-gu" },
  "mokdong-station": { name: "목동역", gu: "yangcheon-gu" },
  "yeonsinnae-station": { name: "연신내역", gu: "eunpyeong-gu" },
  "nowon-station": { name: "노원역", gu: "nowon-gu" },
  "jongno-3ga-station": { name: "종로3가역", gu: "jongno-gu" },
  "gwanghwamun-station": { name: "광화문역", gu: "jongno-gu" },
  "myeongdong-station": { name: "명동역", gu: "jung-gu" },
  "euljiro-1ga-station": { name: "을지로입구역", gu: "jung-gu" },
};

// 핵심 생활권: slug → { name, gu(slug) }
export const LIFE = {
  "gangnam-yeoksam": { name: "강남역·역삼", gu: "gangnam-gu" },
  "samseong-seolleung": { name: "삼성·선릉", gu: "gangnam-gu" },
  "cheongdam-apgujeong": { name: "청담·압구정", gu: "gangnam-gu" },
  "nonhyeon-sinsa": { name: "논현·신사", gu: "gangnam-gu" },
  "jamsil-songpa": { name: "잠실·송파", gu: "songpa-gu" },
  "munjeong-garak": { name: "문정·가락", gu: "songpa-gu" },
  "hongdae-hapjeong": { name: "홍대·합정", gu: "mapo-gu" },
  "gongdeok-mapo": { name: "공덕·마포", gu: "mapo-gu" },
  "yeouido-yeongdeungpo": { name: "여의도·영등포", gu: "yeongdeungpo-gu" },
  "mullae-dangsan": { name: "문래·당산", gu: "yeongdeungpo-gu" },
  "gudi-gadi": { name: "구디·가디", gu: "guro-gu" },
  "magok-balsan": { name: "마곡·발산", gu: "gangseo-gu" },
  "seongsu-wangsimni": { name: "성수·왕십리", gu: "seongdong-gu" },
  "kondae-gwangjin": { name: "건대·광진", gu: "gwangjin-gu" },
  "yongsan-seoul-station": { name: "용산·서울역", gu: "yongsan-gu" },
  "hannam-itaewon": { name: "한남·이태원", gu: "yongsan-gu" },
  "mokdong-yangcheon": { name: "목동·양천", gu: "yangcheon-gu" },
  "sillim-seoul-univ": { name: "신림·서울대입구", gu: "gwanak-gu" },
  "sadang-isu": { name: "사당·이수", gu: "dongjak-gu" },
  "yeonsinnae-eunpyeong": { name: "연신내·은평", gu: "eunpyeong-gu" },
  "nowon-sanggye": { name: "노원·상계", gu: "nowon-gu" },
  "sangbong-jungnang": { name: "상봉·중랑", gu: "jungnang-gu" },
  "jongno-gwanghwamun": { name: "종로·광화문", gu: "jongno-gu" },
  "myeongdong-euljiro": { name: "명동·을지로", gu: "jung-gu" },
  "dongdaemun-cheongnyangni": { name: "동대문·청량리", gu: "dongdaemun-gu" },
};

// ---------- URL 헬퍼 ----------
export const guUrl = (slug) => `/seoul/${slug}/`;
export const areaUrl = (slug) => `/seoul/area/${slug}/`;
export const stationUrl = (slug) => `/seoul/station/${slug}/`;
export const lifeUrl = (slug) => `/seoul/life/${slug}/`;

export const guRef = (slug) => ({ name: GU[slug], url: guUrl(slug) });
export const areaRef = (slug) => ({ name: AREA[slug], url: areaUrl(slug) });
export const stRef = (slug) => ({ name: STATION[slug].name, url: stationUrl(slug) });
export const lifeRef = (slug) => ({ name: LIFE[slug].name, url: lifeUrl(slug) });
