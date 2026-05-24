# DESIGN_WEB_RETURNHOUND.md — 웹 디자인 시스템

## 컬러 토큰 (`src/tokens/web.js`)

### 브랜드

| 토큰 키 | 값 | 용도 |
|---|---|---|
| `color.brand` | `#F5C518` | 메인 골드 — 로고·강조·라벨 |
| `color.brandStrong` | `#D4A800` | 골드 hover / 눌림 상태 |
| `color.brandSoft` | `rgba(245,197,24,0.12)` | 골드 배경 틴트 (카드 강조) |
| `color.danger` | `#FF4B4B` | 부당환불·블랙컨슈머·리스크 |
| `color.dangerStrong` | `#E53E3E` | danger hover |

### 다크 서피스

| 토큰 키 | 값 | 용도 |
|---|---|---|
| `color.bg` | `#141416` | 페이지 베이스 배경 |
| `color.card` | `#1E1E22` | 기본 카드 배경 |
| `color.elevated` | `#28282E` | 모달·툴팁·높은 레이어 |

### 텍스트

| 토큰 키 | 값 | 용도 |
|---|---|---|
| `color.text` | `#FFFFFF` | 기본 텍스트 |
| `color.textSub` | `#8A8A9A` | 보조 설명, 라벨 아래 sub |
| `color.textMuted` | `#5A5A6A` | 최하위 강도 — 타임스탬프 등 |

### 보더 / 차트

| 토큰 키 | 값 | 용도 |
|---|---|---|
| `color.border` | `#2A2A32` | 카드 기본 테두리 |
| `color.borderHover` | `#3A3A45` | 카드 hover 테두리 |
| `color.chartInactive` | `#9A9A9A` | 차트 비강조 바 |

### 상태

| 토큰 키 | 값 | 용도 |
|---|---|---|
| `color.warn` | `#E5484D` | 경고 |
| `color.ok` | `#10B981` | 성공·완료 |

---

## 타이포그래피

### 폰트 패밀리
```
Pretendard Variable, Pretendard, -apple-system, Apple SD Gothic Neo, system-ui, sans-serif
```

### 스케일 (`src/tokens/web.js` → `type`)

| 키 | size (clamp) | weight | 용도 |
|---|---|---|---|
| `display` | clamp(44px, 6.5vw, 96px) | 800 | Hero 최상위 |
| `h1` | clamp(32px, 4.5vw, 64px) | 800 | 섹션 대타이틀 |
| `h2` | clamp(26px, 3.2vw, 48px) | 700 | 서브 헤드라인 |
| `h3` | clamp(20px, 1.9vw, 28px) | 700 | 카드 타이틀 |
| `lead` | clamp(16px, 1.4vw, 20px) | 400 | 리드 카피 |
| `body` | 16px | 400 | 본문 |
| `caption` | 13px | 500 | 캡션·메타 |
| `eyebrow` | 19px | 800 | 섹션 라벨 (대문자) |

### 라벨 패턴 (핵심)
- **골드 영문 대문자** (예: `BUSINESS MODEL`) + `letter-spacing: 0.08em`
- 라벨 아래 **흰색 Bold 한글 헤드라인**

---

## 컴포넌트 패턴

### SectionHeader

```jsx
// label: 골드 대문자 영문 / headline: 흰색 Bold 한글
<SectionHeader label="MARKET SIZE" headline="국내 셀러 정산 누락 시장" />
```

- `label`: `color.brand`, `font-weight: 800`, `text-transform: uppercase`, `letter-spacing: 0.08em`
- `headline`: `color.text`, `type.h1` 스케일, `font-weight: 800`
- 둘 사이 간격: `8px`

### 카드

```
background: color.card (#1E1E22)
border-radius: 16px ~ 20px
border: 1px solid color.border (#2A2A32)
hover → border: 1px solid color.borderHover (#3A3A45)
transition: border-color 180ms ease
```

### 차트 (Bar)

| 항목 | 값 |
|---|---|
| 비강조 바 | `color.chartInactive` `#9A9A9A` |
| 강조 바 (최신/핵심) | `color.brand` `#F5C518` |
| 라인 차트 선 | `#F5C518` |
| 라인 차트 닷 | `#F5C518`, radius 4px |
| 축 텍스트 | `color.textSub` |
| 그리드 라인 | `color.border` |

### 연결선 (팀 조직도·페인포인트·AS-IS/TO-BE)

```
border: 1px dashed color.border
종단 닷: width/height 8px, background color.brand, border-radius 50%
```

### 인용/하이라이트 박스 (비전 섹션)

```
border-left: 3px solid color.brand
background: linear-gradient(90deg, rgba(245,197,24,0.08) 0%, transparent 100%)
padding: 16px 20px
```

---

## 강릉페이 잔재 제거 대상

### 블루 토큰 (전면 삭제)
- `color.brand #1D4ED8`
- `color.brandStrong #1B4FD8`
- `color.brandPale #EEF2FF`
- `color.brandSky #F1F7FF`
- `color.brandAlt #4B82DF`

### 라이트 배경 토큰 (배경 용도 삭제)
- `color.bg #F5F5F5`
- `color.white #FFFFFF` (배경으로만 쓰인 경우)
- `color.bgAlpha rgba(245,245,245,0.88)`

### 강릉페이 전용 컴포넌트 (비활성화 또는 삭제)
- `src/mini/ChargeMini.jsx` — 강릉페이 충전 화면
- `src/mini/RefundMini.jsx` — 강릉페이 환불 화면
- `src/mini/HomeCoachMini.jsx` — 강릉페이 홈 코치
- `src/mini/BottomNavBar.jsx` — 강릉페이 하단 탭바
- `src/mini/minitokens.js` — 강릉페이 미니 토큰
- `src/sections/DualDesignSystem.jsx` — iOS/Android 토글 섹션
