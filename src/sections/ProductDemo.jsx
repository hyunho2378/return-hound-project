import { color, font, layout } from '../tokens/web.js';
import { useReveal } from '../lib/useReveal.js';
import { useCountUp } from '../lib/useCountUp.js';
import SectionHeader from '../components/SectionHeader.jsx';
import BrowserFrame from '../components/BrowserFrame.jsx';
import rh from '../data/returnhound.json';

const { productDemo } = rh;

export default function ProductDemo() {
  const [headerRef, headerVisible] = useReveal({ threshold: 0.1 });

  return (
    <>
      <style>{`
        .rh-demo-row {
          display: flex;
          align-items: center;
          gap: 48px;
        }
        .rh-demo-row.odd { flex-direction: row-reverse; }
        .rh-demo-text { flex: 0 0 320px; }
        .rh-demo-frame { flex: 1; min-width: 0; max-width: 680px; }
        @media (max-width: 900px) {
          .rh-demo-row, .rh-demo-row.odd { flex-direction: column; }
          .rh-demo-text { flex: none; width: 100%; }
          .rh-demo-frame { width: 100%; }
        }
      `}</style>
      <section
        id="demo"
        style={{
          background: color.bg,
          fontFamily: font.family,
          padding: `${layout.sectionY} ${layout.gut}`,
        }}
      >
        <div style={{ maxWidth: layout.container, margin: '0 auto' }}>
          <div
            ref={headerRef}
            style={{
              opacity: headerVisible ? 1 : 0,
              transform: headerVisible ? 'none' : 'translateY(20px)',
              transition: 'opacity 0.6s ease-out, transform 0.6s ease-out',
              marginBottom: 56,
            }}
          >
            <SectionHeader label="PRODUCT" headline="앱 MVP 5화면" />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 56 }}>
            {productDemo.screens.map((screen, i) => (
              <ScreenItem key={screen.id} screen={screen} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function ScreenItem({ screen, index }) {
  const [ref, visible] = useReveal({ threshold: 0.15 });
  const isOdd = index % 2 !== 0;

  return (
    <div ref={ref}>
      <div className={`rh-demo-row${isOdd ? ' odd' : ''}`}>
        {/* 텍스트 패널 */}
        <div
          className="rh-demo-text"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'none' : `translateX(${isOdd ? 24 : -24}px)`,
            transition: 'opacity 0.65s ease-out, transform 0.65s ease-out',
          }}
        >
          <span style={{
            color: color.brand,
            fontSize: 12,
            fontWeight: 800,
            letterSpacing: '0.1em',
            fontFamily: font.family,
          }}>
            {String(index + 1).padStart(2, '0')} / {String(productDemo.screens.length).padStart(2, '0')}
          </span>
          <h3 style={{
            color: color.text,
            fontSize: 'clamp(20px, 2vw, 28px)',
            fontWeight: 800,
            lineHeight: 1.3,
            margin: '12px 0 12px',
            fontFamily: font.family,
          }}>
            {screen.title}
          </h3>
          <p style={{
            color: color.textSub,
            fontSize: 15,
            fontWeight: 500,
            lineHeight: 1.7,
            margin: '0 0 20px',
            fontFamily: font.family,
          }}>
            {screen.desc}
          </p>
          {screen.highlight && (
            <div style={{
              display: 'inline-block',
              background: color.brandSoft,
              border: `1px solid ${color.brand}`,
              borderRadius: 8,
              padding: '8px 14px',
              color: color.brand,
              fontSize: 15,
              fontWeight: 700,
              fontFamily: font.family,
            }}>
              {screen.highlight}
            </div>
          )}
        </div>

        {/* BrowserFrame */}
        <div
          className="rh-demo-frame"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'none' : `translateX(${isOdd ? -24 : 24}px)`,
            transition: 'opacity 0.65s ease-out 80ms, transform 0.65s ease-out 80ms',
          }}
        >
          <BrowserFrame>
            <ScreenMock screen={screen} visible={visible} />
          </BrowserFrame>
        </div>
      </div>
    </div>
  );
}

/* ── 화면별 목업 ─────────────────────────────────────── */

function ScreenMock({ screen, visible }) {
  switch (screen.id) {
    case 'dashboard':  return <DashboardMock screen={screen} />;
    case 'upload':     return <UploadMock screen={screen} />;
    case 'claims':     return <ClaimsMock screen={screen} />;
    case 'progress':   return <ProgressMock screen={screen} />;
    case 'blacklist':  return <BlacklistMock screen={screen} visible={visible} />;
    default:           return <DefaultMock screen={screen} />;
  }
}

/* 공통 내부 헤더 */
function MockHeader({ title }) {
  return (
    <div style={{
      padding: '10px 16px',
      borderBottom: `1px solid ${color.border}`,
      display: 'flex',
      alignItems: 'center',
      gap: 8,
    }}>
      <div style={{ width: 6, height: 6, borderRadius: '50%', background: color.brand }} />
      <span style={{ color: color.textSub, fontSize: 12, fontFamily: font.family, fontWeight: 600, letterSpacing: '0.02em' }}>
        {title}
      </span>
    </div>
  );
}

/* 1. 대시보드 */
function DashboardMock({ screen }) {
  return (
    // TODO: 실제 대시보드 스크린샷으로 교체
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: color.elevated }}>
      <MockHeader title="Return Hound · 대시보드" />
      <div style={{ flex: 1, padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <p style={{ color: color.textSub, fontSize: 11, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', margin: 0, fontFamily: font.family }}>
          누적 회수 금액
        </p>
        <p style={{ color: color.brand, fontSize: 'clamp(24px,3vw,36px)', fontWeight: 800, margin: 0, fontFamily: font.family, lineHeight: 1 }}>
          1,740,000원
        </p>
        <p style={{ color: color.textSub, fontSize: 12, margin: 0, fontFamily: font.family }}>
          {screen.highlight}
        </p>
        <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
          {[{ l: '이번 달', v: '441,800원' }, { l: '회수 건수', v: '12건' }, { l: '성공률', v: '94%' }].map(item => (
            <div key={item.l} style={{ flex: 1, background: color.card, borderRadius: 8, padding: '10px 12px', border: `1px solid ${color.border}` }}>
              <p style={{ color: color.textSub, fontSize: 10, margin: '0 0 4px', fontFamily: font.family }}>{item.l}</p>
              <p style={{ color: color.text, fontSize: 15, fontWeight: 700, margin: 0, fontFamily: font.family }}>{item.v}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* 2. 업로드 + AI 탐지 */
function UploadMock({ screen }) {
  const [countRef, count] = useCountUp(441800, 1400);
  return (
    // TODO: 실제 업로드·탐지 결과 스크린샷으로 교체
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: color.elevated }}>
      <MockHeader title="정산 엑셀 업로드 → AI 분석 완료 (4초)" />
      <div ref={countRef} style={{ flex: 1, padding: '14px 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <span style={{ color: color.textSub, fontSize: 12, fontFamily: font.family }}>회수 가능 금액</span>
          <span style={{ color: color.brand, fontSize: 'clamp(22px,2.5vw,30px)', fontWeight: 800, fontFamily: font.family }}>
            {count.toLocaleString('ko-KR')}원
          </span>
        </div>
        <div style={{ height: 1, background: color.border }} />
        {screen.detection && screen.detection.map((d) => (
          <div key={d.type} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', background: color.card, borderRadius: 8, border: `1px solid ${color.border}` }}>
            <div>
              <span style={{ color: color.text, fontSize: 13, fontWeight: 600, fontFamily: font.family }}>{d.type}</span>
              <span style={{ color: color.textSub, fontSize: 11, marginLeft: 6, fontFamily: font.family }}>{d.count}건</span>
            </div>
            <span style={{ color: color.brand, fontSize: 14, fontWeight: 700, fontFamily: font.family }}>{d.amount}</span>
          </div>
        ))}
        <button style={{ marginTop: 4, padding: '10px', background: color.brand, border: 'none', borderRadius: 8, color: color.bg, fontSize: 13, fontWeight: 700, fontFamily: font.family, cursor: 'default' }}>
          원클릭 클레임 제출
        </button>
      </div>
    </div>
  );
}

/* 3. 자동 클레임 생성 */
function ClaimsMock({ screen }) {
  const CLAIMS = [
    { platform: '쿠팡', type: '정산 누락', amount: '123,400원', status: '제출 완료' },
    { platform: '스마트스토어', type: '부당환불 이의제기', amount: '198,000원', status: '제출 완료' },
    { platform: '쿠팡', type: '배송 분실 보상', amount: '35,800원', status: '검토 중' },
  ];
  return (
    // TODO: 실제 클레임 생성 스크린샷으로 교체
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: color.elevated }}>
      <MockHeader title="자동 클레임 생성 · 3건" />
      <div style={{ flex: 1, padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {CLAIMS.map((c) => (
          <div key={c.type} style={{ background: color.card, borderRadius: 8, padding: '10px 14px', border: `1px solid ${color.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <span style={{ color: color.textSub, fontSize: 10, fontWeight: 700, letterSpacing: '0.04em', fontFamily: font.family }}>{c.platform.toUpperCase()}</span>
              <span style={{ color: color.text, fontSize: 13, fontWeight: 600, fontFamily: font.family }}>{c.type}</span>
              <span style={{ color: color.brand, fontSize: 13, fontFamily: font.family }}>{c.amount}</span>
            </div>
            <span style={{
              padding: '4px 8px',
              borderRadius: 20,
              fontSize: 11,
              fontWeight: 700,
              fontFamily: font.family,
              background: c.status === '제출 완료' ? 'rgba(16,185,129,0.15)' : color.brandSoft,
              color: c.status === '제출 완료' ? color.ok : color.brand,
            }}>
              {c.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* 4. 회수 진행 대시보드 */
function ProgressMock({ screen }) {
  const COLS = [
    { label: '전체', count: 5, pct: 100 },
    { label: '진행 중', count: 2, pct: 40, accent: color.brand },
    { label: '완료',    count: 2, pct: 40, accent: color.ok },
    { label: '거절',    count: 1, pct: 20, accent: color.danger },
  ];
  return (
    // TODO: 실제 회수 진행 스크린샷으로 교체
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: color.elevated }}>
      <MockHeader title="회수 진행 대시보드" />
      <div style={{ flex: 1, padding: '14px 20px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'flex', gap: 10 }}>
          {COLS.map((col) => (
            <div key={col.label} style={{ flex: 1, background: color.card, borderRadius: 8, padding: '10px', border: `1px solid ${col.accent ?? color.border}` }}>
              <p style={{ color: col.accent ?? color.textSub, fontSize: 10, fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase', margin: '0 0 4px', fontFamily: font.family }}>{col.label}</p>
              <p style={{ color: color.text, fontSize: 20, fontWeight: 800, margin: 0, fontFamily: font.family }}>{col.count}</p>
            </div>
          ))}
        </div>
        <div style={{ background: color.card, borderRadius: 8, overflow: 'hidden', height: 8, display: 'flex' }}>
          <div style={{ width: '40%', background: color.brand }} />
          <div style={{ width: '40%', background: color.ok }} />
          <div style={{ width: '20%', background: color.danger }} />
        </div>
        <p style={{ color: color.textSub, fontSize: 11, margin: 0, fontFamily: font.family }}>
          완료율 40% · 진행 중 2건
        </p>
      </div>
    </div>
  );
}

/* 5. AI 블랙컨슈머 리포트 */
function BlacklistMock({ screen, visible }) {
  const score = 87;
  const [ref, count] = useCountUp(score, 1200);
  return (
    // TODO: 실제 블랙컨슈머 리포트 스크린샷으로 교체
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: color.elevated }}>
      <MockHeader title="AI 블랙컨슈머 리포트" />
      <div ref={ref} style={{ flex: 1, padding: '14px 20px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <p style={{ color: color.text, fontSize: 16, fontWeight: 700, margin: '0 0 2px', fontFamily: font.family }}>구매자A</p>
            <p style={{ color: color.textSub, fontSize: 12, margin: 0, fontFamily: font.family }}>최근 30일 이내 환불 요청 7회</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <p style={{ color: color.danger, fontSize: 28, fontWeight: 800, margin: 0, lineHeight: 1, fontFamily: font.family }}>
              {count}
            </p>
            <p style={{ color: color.textSub, fontSize: 11, margin: 0, fontFamily: font.family }}>/ 100점</p>
          </div>
        </div>

        {/* 게이지 바 */}
        <div>
          <div style={{ height: 10, background: color.border, borderRadius: 5, overflow: 'hidden' }}>
            <div style={{
              height: '100%',
              width: visible ? `${score}%` : '0%',
              background: `linear-gradient(90deg, ${color.warn}, ${color.danger})`,
              borderRadius: 5,
              transition: 'width 1.2s ease-out 300ms',
            }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
            <span style={{ color: color.textSub, fontSize: 10, fontFamily: font.family }}>낮음</span>
            <span style={{ color: color.danger, fontSize: 10, fontWeight: 700, fontFamily: font.family }}>고위험</span>
          </div>
        </div>

        {/* 태그 */}
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {['반품 미발송 의심', '동일 사유 반복', '구매 후 즉시 환불'].map(tag => (
            <span key={tag} style={{ padding: '4px 8px', borderRadius: 20, fontSize: 11, fontWeight: 600, fontFamily: font.family, background: 'rgba(255,75,75,0.12)', color: color.danger }}>
              {tag}
            </span>
          ))}
        </div>

        <div style={{ background: color.card, borderRadius: 8, padding: '10px 12px', border: `1px solid ${color.danger}`, marginTop: 'auto' }}>
          <p style={{ color: color.danger, fontSize: 12, fontWeight: 700, margin: '0 0 4px', fontFamily: font.family }}>AI 권고 대응</p>
          <p style={{ color: color.textSub, fontSize: 12, margin: 0, fontFamily: font.family }}>
            환불 승인 전 반품 실물 도착 여부를 확인하세요.
          </p>
        </div>
      </div>
    </div>
  );
}

/* fallback */
function DefaultMock({ screen }) {
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: color.elevated }}>
      <MockHeader title={screen.title} />
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <p style={{ color: color.textSub, fontSize: 13, fontFamily: font.family }}>
          {/* TODO: 실제 스크린샷으로 교체 */}
          {screen.title} 목업
        </p>
      </div>
    </div>
  );
}
