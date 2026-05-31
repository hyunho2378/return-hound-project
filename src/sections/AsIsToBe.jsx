import { color, font, layout } from '../tokens/web.js';
import { useReveal } from '../lib/useReveal.js';
import SectionHeader from '../components/SectionHeader.jsx';
import rh from '../data/returnhound.json';

const { asIsToBe } = rh;

export default function AsIsToBe() {
  const [headerRef, headerVisible] = useReveal({ threshold: 0.1 });
  const [gridRef, gridVisible] = useReveal({ threshold: 0.05 });

  return (
    <>
      <style>{`
        .rh-asis-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px 32px;
        }
        @media (max-width: 768px) {
          .rh-asis-grid { grid-template-columns: 1fr; }
        }
      `}</style>
      <section
        id="asis"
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
              marginBottom: 48,
            }}
          >
            <SectionHeader label="AS-IS / TO-BE" headline={asIsToBe.headline} />
          </div>

          {/* 4쌍 그리드 */}
          <div
            ref={gridRef}
            className="rh-asis-grid"
          >
            {asIsToBe.pairs.map((pair, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  opacity: gridVisible ? 1 : 0,
                  transform: gridVisible ? 'none' : 'translateY(20px)',
                  transition: `opacity 0.6s ease-out ${i * 80}ms, transform 0.6s ease-out ${i * 80}ms`,
                }}
              >
                {/* AS-IS */}
                <div style={{
                  background: color.card,
                  border: `1px solid ${color.border}`,
                  borderRadius: 12,
                  padding: '16px 20px',
                }}>
                  <span style={{
                    display: 'block',
                    color: color.textSub,
                    fontSize: 10,
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    marginBottom: 8,
                    fontFamily: font.family,
                  }}>
                    AS-IS
                  </span>
                  <p style={{
                    color: color.textSub,
                    fontSize: 15,
                    fontWeight: 500,
                    lineHeight: 1.6,
                    margin: 0,
                    fontFamily: font.family,
                  }}>
                    {pair.asIs}
                  </p>
                </div>

                {/* 연결선: dashed + 골드 닷 */}
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  height: 44,
                }}>
                  <div style={{ width: 0, flex: 1, borderLeft: `2px dashed ${color.border}` }} />
                  <div style={{
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    background: color.brand,
                    flexShrink: 0,
                  }} />
                  <div style={{ width: 0, flex: 1, borderLeft: `2px dashed ${color.border}` }} />
                </div>

                {/* TO-BE */}
                <div style={{
                  background: color.card,
                  border: `1px solid ${color.brand}`,
                  borderRadius: 12,
                  padding: '16px 20px',
                }}>
                  <span style={{
                    display: 'block',
                    color: color.brand,
                    fontSize: 10,
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    marginBottom: 8,
                    fontFamily: font.family,
                  }}>
                    TO-BE
                  </span>
                  <p style={{
                    color: color.brand,
                    fontSize: 15,
                    fontWeight: 700,
                    lineHeight: 1.6,
                    margin: 0,
                    fontFamily: font.family,
                  }}>
                    {pair.toBe}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
