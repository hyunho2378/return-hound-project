import { color, font, layout } from '../tokens/web.js';
import { useReveal } from '../lib/useReveal.js';
import SectionHeader from '../components/SectionHeader.jsx';
import Logo from '../components/Logo.jsx';
import rh from '../data/returnhound.json';

const { businessModel } = rh;
const { flow } = businessModel;

export default function BusinessModel() {
  const [headerRef, headerVisible] = useReveal({ threshold: 0.1 });
  const [diagRef, diagVisible] = useReveal({ threshold: 0.1 });
  const [bottomRef, bottomVisible] = useReveal({ threshold: 0.1 });

  return (
    <>
      <style>{`
        .rh-bm-wrap { overflow-x: auto; }
        .rh-bm-diagram { display: flex; align-items: center; justify-content: center; min-width: 560px; }
      `}</style>
      <section
        id="business"
        style={{ background: color.bg, fontFamily: font.family, padding: `${layout.sectionY} ${layout.gut}` }}
      >
        <div style={{ maxWidth: layout.container, margin: '0 auto' }}>
          {/* 헤더 */}
          <div
            ref={headerRef}
            style={{
              opacity: headerVisible ? 1 : 0,
              transform: headerVisible ? 'none' : 'translateY(20px)',
              transition: 'opacity 0.6s ease-out, transform 0.6s ease-out',
              marginBottom: 40,
            }}
          >
            <SectionHeader label="BUSINESS MODEL" headline={businessModel.headline} />
          </div>

          {/* 다이어그램 */}
          <div
            ref={diagRef}
            className="rh-bm-wrap"
            style={{
              opacity: diagVisible ? 1 : 0,
              transition: 'opacity 0.7s ease-out',
              marginBottom: 40,
            }}
          >
            <div className="rh-bm-diagram">
              {/* 판매자 */}
              <BmNode label={flow.left} bg={color.text} textColor={color.bg} size={128} />

              {/* 좌 연결 */}
              <BmConnector
                forward={flow.toCenter}
                backward={flow.toSeller}
              />

              {/* RETURN HOUND — 중앙 골드 원 */}
              <div style={{
                width: 168,
                height: 168,
                borderRadius: '50%',
                background: color.brand,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
                flexShrink: 0,
                boxShadow: `0 0 0 8px ${color.brandSoft}`,
              }}>
                <Logo color="black" width={36} />
                <span style={{ color: '#141416', fontSize: 10, fontWeight: 800, letterSpacing: '0.06em', fontFamily: font.family }}>
                  RETURN HOUND
                </span>
              </div>

              {/* 우 연결 */}
              <BmConnector
                forward={flow.toPlatform}
                backward={flow.fromPlatform}
              />

              {/* 플랫폼 */}
              <BmNode label={flow.right} bg={color.elevated} textColor={color.text} size={128} />
            </div>
          </div>

          {/* 성공 수수료 + streams */}
          <div
            ref={bottomRef}
            style={{
              opacity: bottomVisible ? 1 : 0,
              transform: bottomVisible ? 'none' : 'translateY(16px)',
              transition: 'opacity 0.6s ease-out, transform 0.6s ease-out',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 16,
            }}
          >
            <div style={{
              background: color.brandSoft,
              border: `1px solid ${color.brand}`,
              borderRadius: 24,
              padding: '10px 24px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
            }}>
              <span style={{ color: color.brand, fontSize: 16, fontWeight: 800, fontFamily: font.family }}>
                {businessModel.fee}
              </span>
            </div>

            <p style={{
              color: color.textSub,
              fontSize: 13,
              fontWeight: 500,
              margin: 0,
              fontFamily: font.family,
              textAlign: 'center',
            }}>
              {businessModel.note}
            </p>

            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
              {businessModel.streams.map((stream, i) => (
                <div
                  key={stream}
                  style={{
                    background: color.card,
                    border: `1px solid ${i === 0 ? color.brand : color.border}`,
                    borderRadius: 12,
                    padding: '10px 18px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  <div style={{ width: 6, height: 6, borderRadius: '50%', background: i === 0 ? color.brand : color.chartInactive, flexShrink: 0 }} />
                  <span style={{
                    color: i === 0 ? color.brand : color.text,
                    fontSize: 14,
                    fontWeight: i === 0 ? 700 : 500,
                    fontFamily: font.family,
                  }}>
                    {stream}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function BmNode({ label, bg, textColor, size }) {
  return (
    <div style={{
      width: size,
      height: size,
      borderRadius: '50%',
      background: bg,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 12,
      flexShrink: 0,
      border: `1px solid ${color.border}`,
    }}>
      <span style={{
        color: textColor,
        fontSize: 13,
        fontWeight: 700,
        textAlign: 'center',
        lineHeight: 1.4,
        fontFamily: font.family,
        wordBreak: 'keep-all',
      }}>
        {label}
      </span>
    </div>
  );
}

function BmConnector({ forward, backward }) {
  return (
    <div style={{ flex: 1, minWidth: 48, display: 'flex', flexDirection: 'column', gap: 10, padding: '0 4px' }}>
      {/* 위: forward (→) — label 출발점, 화살표 도착점 */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <span style={{ color: color.textSub, fontSize: 10, fontWeight: 600, whiteSpace: 'nowrap', fontFamily: font.family, flexShrink: 0 }}>
          {forward}
        </span>
        <div style={{ flex: 1, borderTop: `1px dashed ${color.border}` }} />
        <span style={{ color: color.brand, fontSize: 14, lineHeight: 1, flexShrink: 0 }}>›</span>
      </div>
      {/* 아래: backward (←) — 화살표 출발점, label 도착점 */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <span style={{ color: color.brand, fontSize: 14, lineHeight: 1, flexShrink: 0 }}>‹</span>
        <div style={{ flex: 1, borderTop: `1px dashed ${color.border}` }} />
        <span style={{ color: color.textSub, fontSize: 10, fontWeight: 600, whiteSpace: 'nowrap', fontFamily: font.family, flexShrink: 0 }}>
          {backward}
        </span>
      </div>
    </div>
  );
}
