# 간다GO · 서울 출장마사지 생활권 지역 안내

서울 25개 구와 5대 생활권을 기준으로 자택·호텔·오피스텔 방문 전 확인사항을 안내하는
정적(SSG) 지역 안내 사이트입니다. 프리미엄 네이비·샴페인 골드 팔레트(Pretendard),
Google Search Essentials·스팸 정책·구조화 데이터 정책을 반영해 설계했습니다.

## 빌드

```bash
node build.mjs      # 루트에 정적 HTML + sitemap.xml + robots.txt 생성
node scripts/check-seo.mjs   # description 80자·중복·깨진 링크·본문 길이 점검
```

정적 결과물이므로 루트를 그대로 정적 호스팅하면 됩니다. `/` 는 `/seoul/` 로 이동합니다.

## 구조

```
src/
  data/
    site.mjs            상호·전화·텔레그램·요금 등 전역 설정
    registry.mjs        구/생활권/역세권 슬러그·URL 레지스트리(내부링크 무결성)
    areas.mjs           5대 생활권
    districts/          25개 구(권역별 파일)
    life.mjs            핵심 생활권 25
    stations.mjs        주요 역세권 30
    static/             이용 장소·예약 전 확인·운영/개인정보/법적/문의
  lib/
    render.mjs          레이아웃·head·JSON-LD 스키마·헤더/푸터
    blocks.mjs          Who/How/Why · FAQ · 불법 안내 · 권위 외부링크
    pages.mjs           구·생활권·역세권·단순 페이지 템플릿(본문 2,000자+)
    home.mjs            서울 메인
assets/css/             tokens.css(프리미엄 팔레트) · main.css(컴포넌트 오버레이)
assets/img/             og-seoul.svg(og:image·schema image 공통) · logo · favicon
```

## SEO 정책 요약

- **description 전 페이지 80자 이내** (빌드 시 초과 경고, `check-seo.mjs`로 검증)
- **스키마**: WebPage · BreadcrumbList · Organization · FAQPage · ImageObject · ItemList
  (LocalBusiness·Review·AggregateRating 미사용 — 실제 오프라인 매장 주소 없음)
- **noindex 정책**: 본문 2,000자 미만·중복·준비 중 페이지는 색인 제외, 대표 페이지로 통합
- **역세권**: 출구별·노선별 페이지 없음 — 역명 기준 1개 URL
- **번호동 통합**: 역삼1·2동 → 역삼동 등 대표동으로 묶음
- **내부링크**: 롱테일 앵커(예: “강남역·역삼 호텔 숙소 이용 전 확인”)
- **외부링크**: 서울시·개인정보보호위원회·한국소비자원·Google Search Central 등 공식 출처만
- **이미지**: og:image + schema image 동시 지정, image sitemap 포함, LCP preload

## 설정 시 교체 항목

- `src/data/site.mjs`
  - `baseUrl` → 실제 배포 도메인
  - `telegram` / `telegramBuild` / `telegramPartner` → 실제 텔레그램 링크
