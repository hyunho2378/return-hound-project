import { color, font } from '../tokens/web.js';

// 신호등 컬러는 macOS 표준값으로 고정 (디자인 토큰 외)
const LIGHTS = ['#FF5F56', '#FFBD2E', '#27C93F'];

export default function BrowserFrame({ children, title }) {
  return (
    <div style={{
      border: `1px solid ${color.border}`,
      borderRadius: 12,
      overflow: 'hidden',
      fontFamily: font.family,
    }}>
      {/* 상단 바 */}
      <div style={{
        background: color.elevated,
        height: 36,
        display: 'flex',
        alignItems: 'center',
        padding: '0 12px',
        gap: 8,
        flexShrink: 0,
      }}>
        {/* 신호등 */}
        <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
          {LIGHTS.map((c, i) => (
            <div key={i} style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              background: c,
            }} />
          ))}
        </div>

        {/* 주소창 */}
        <div style={{
          flex: 1,
          background: color.card,
          borderRadius: 6,
          height: 22,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 8px',
        }}>
          <span style={{
            color: color.textMuted,
            fontSize: 11,
            fontWeight: 400,
            letterSpacing: '0.01em',
          }}>
            {title ?? 'seller-guard.vercel.app'}
          </span>
        </div>
      </div>

      {/* 콘텐츠 영역 — 16:10 */}
      <div style={{
        width: '100%',
        aspectRatio: '16/10',
        background: color.card,
        overflow: 'hidden',
        position: 'relative',
      }}>
        {children}
      </div>
    </div>
  );
}
