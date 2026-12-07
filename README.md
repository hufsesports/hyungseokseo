# hyungseokseo.com

Astro 기반 개인 홈페이지. 1단 구성, 상단 KO/EN 버튼으로 국문·영문 전환(선택은 브라우저에 저장, 처음엔 브라우저 언어 기준).

## 구조
```
src/data/site.ts        메뉴·메인 문구·경력·학력·연구 실적·연락처 (여기만 고치면 됨)
src/data/teaching.ts    Teaching 페이지 과목 정보 (국문·영문)
src/i18n.ts, src/components/T.astro  언어 전환 — 문구는 { ko: '...', en: '...' } 로 적고 <T t={...} /> 로 출력
src/styles/global.css   디자인 토큰 (폰트·색·여백·2단/3단 그리드)
src/layouts/Base.astro  상단 메뉴(히어로 위 투명 → 스크롤 시 진하게, 드롭다운), 하위 메뉴, 푸터, SEO
src/components/         Hero(사진+테두리 타이틀), Band(회색 띠 섹션), Journey(사진 스트립)
src/pages/              URL = 파일 경로
```

## 로컬 실행
```
npm install
npm run dev      # http://localhost:4321
npm run build    # dist/ 생성
```

## 자주 하는 수정
- Journey 사진 추가: `public/journey/`에 파일 → `site.ts`의 `journey`에 한 줄
- 메뉴 추가: `site.ts`의 `nav` (label은 { ko, en })
- 홈 구성: Hero → 소개(인사말·경력·학력) → 발자취 → 연구·실적 → 연락처
- 예전 QA Hub·T1A PTE 주소는 `public/_redirects`로 `/teaching/`에 301 이동
- 새 페이지: `src/pages/이름/index.astro` 생성 → `Base` + `Hero` + `Band` 조합

## 배포 (Cloudflare Pages)
- GitHub 저장소 연결 → Framework preset: Astro
- Build command: `npm run build` / Output: `dist`
- Custom domains에 `hyungseokseo.com` 추가

## 관리자 페이지 (/admin)
- 주소: https://hyungseokseo.com/admin/ (Sveltia CMS)
- Journey 사진 추가·수정·순서 변경 → 저장하면 GitHub에 커밋되고 1~2분 뒤 자동 배포
- 데이터: `src/data/journey.json`, 사진: `public/journey/` (업로드 시 webp·1600px로 자동 변환)
- 로그인: "GitHub로 로그인"은 Cloudflare Pages 환경 변수 `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` 필요
  (GitHub OAuth App 콜백 URL: `https://hyungseokseo.com/api/callback`). 설정 전에는 "액세스 토큰으로 로그인" 사용.
- 로그인 처리: `functions/api/auth.js`, `functions/api/callback.js` (Cloudflare Pages Functions)
- 설정: `public/admin/config.yml`
