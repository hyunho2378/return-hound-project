# RETURNHOUND_PROJECT.md — 프로젝트 전용 작업 지침

## 정체성

| 항목 | 내용 |
|---|---|
| 서비스명 | 리턴 하운드 (RETURN HOUND) |
| 한 줄 정의 | 사장님이 못 받은 돈을, AI가 찾아드립니다. |
| 슬로건 | "사장님, 쿠팡과 네이버가 덜 준 돈, 우리가 찾아올게요." |
| 카테고리 | 국내 온라인 셀러(스마트스토어·쿠팡) 전용 정산금 회수 Web SaaS |
| 차별점 | 국내 유일 정산 누락 자동 탐지 — AI가 플랫폼 클레임을 대신 제출 |
| 팀 | Team LUCID (한림대학교 / HALLYM.UNIV) |
| 기간 | 2026 Station C 아이데이션 캠프 |
| 출품 목적 | 캠프 전시용 포트폴리오 + 앱 MVP 프로토타입 |
| 데모 URL | https://seller-guard.vercel.app/ |

## 기술 스택

| 레이어 | 기술 |
|---|---|
| UI | React 18 + Vite + JSX |
| 스타일 | Tailwind CSS + `src/tokens/web.js` inline style 혼용 |
| 라우팅 | React Router v6 (SPA, HashRouter) |
| 아이콘 | lucide-react (이모지 사용 금지) |
| 차트 | Chart.js (bar/line) |
| 배포 | Vercel (Static) |
| 데이터 | `src/data/returnhound.json` 단일 출처 |

## 데이터 원칙

- **모든 텍스트·수치는 `src/data/returnhound.json` 에서만** 가져온다.
- 컴포넌트 내부에 수치 하드코딩 금지. 반드시 JSON import 후 참조.
- JSON 키 변경 시 사용하는 컴포넌트 목록을 주석으로 JSON 상단에 명시.

### 고정 데모 수치 (절대 변경 금지)

| 수치 | 값 | 위치 |
|---|---|---|
| 회수 가능 금액 | 441,800원 | Hero stats, ProductDemo |
| 탐지 시간 | 4초 | Hero stats, ProductDemo |
| 부당환불 식별 점수 | 87점 (0~100) | Hero stats, ProductDemo |
| 성공 수수료 | 15% | Hero stats, BusinessModel |
| 월 누수 추정 | 174만원 | RevenueSim (예시 셀러 기준) |

## 섹션 구조 (스크롤 순서 고정)

```
Hero → Overview → Market → Problem → PainPoint → Solution →
ProductDemo → BusinessModel → Competition → AsIsToBe → RevenueSim → Team → Vision
```

각 섹션은 `src/sections/` 아래 파일명과 1:1 대응.

## 절대 규칙

1. **수치 일관성** — JSON 단일 출처. 컴포넌트 내 리터럴 금지.
2. **강릉페이 블루 전면 금지** — `#1D4ED8`, `#1B4FD8`, `#4B82DF`, `#EEF2FF`, `#F1F7FF` 사용 불가.
3. **라이트 배경 하드코딩 금지** — `#F5F5F5`(배경 용도), `background: '#FFFFFF'` 사용 불가.
4. **localStorage 금지** — 상태 지속성이 필요하면 URL 파라미터 또는 Context로만.
5. **이모지 금지** — 아이콘은 lucide-react 또는 inline SVG만.
6. **이미지 없는 섹션** — 실제 스크린샷·목업 없이 차트·텍스트·인포그래픽으로 완성.
7. **타입 안전** — prop 변경 시 해당 컴포넌트를 소비하는 모든 호출부 함께 수정.
