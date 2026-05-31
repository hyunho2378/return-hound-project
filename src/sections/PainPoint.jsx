import { color, font, layout } from '../tokens/web.js';
import { useReveal } from '../lib/useReveal.js';
import SectionHeader from '../components/SectionHeader.jsx';
import rh from '../data/returnhound.json';

const { painPoint } = rh;

const CIRCLE_BG = { gold: color.brand, red: color.danger };
const CIRCLE_TEXT = { gold: '#141416', red: '#FFFFFF' };

export default function PainPoint() {
  const [headerRef, headerVisible] = useReveal({ threshold: 0.1 });
  const [bodyRef, bodyVisible] = useReveal({ threshold: 0.05 });

  return (
    <>
      <style>{`
        .rh-pain-row {
          display: flex;
          flex-direction: row;
          align-items: flex-start;
          justify-content: center;
        }
        .rh-pain-connector {
          flex: 1;
          min-width: 24px;
          margin-top: 90px;
          border-top: 2px dashed ${color.brand};
        }
        @media (max-width: 640px) {
          .rh-pain-row { flex-direction: column; align-items: center; }
          .rh-pain-connector { display: none; }
        }
      `}</style>
      <section
        id="painpoint"
        style={{
          background: color.bg,
          fontFamily: font.family,
          padding: `${layout.sectionY} ${layout.gut}`,
        }}
      >
        <div style={{ maxWidth: layout.container, margin: '0 auto' }}>
          {/* 헤더 */}
          <div
            ref={headerRef}
            style={{
              opacity: headerVisible ? 1 : 0,
              transform: headerVisible ? 'none' : 'translateY(20px)',
              transition: 'opacity 0.6s ease-out, transform 0.6s ease-out',
              marginBottom: 24,
            }}
          >
            <SectionHeader label="PAIN POINT" headline={painPoint.subhead} />
          </div>

          {/* 서브 헤드라인 */}
          <p
            style={{
              color: color.text,
              fontSize: 20,
              fontWeight: 700,
              lineHeight: 1.5,
              fontFamily: font.family,
              wordBreak: 'keep-all',
              margin: '0 0 56px',
              opacity: headerVisible ? 1 : 0,
              transition: 'opacity 0.6s ease-out 100ms',
            }}
          >
            {painPoint.headline}
          </p>

          {/* 원 + 연결선 */}
          <div
            ref={bodyRef}
            style={{
              opacity: bodyVisible ? 1 : 0,
              transition: 'opacity 0.7s ease-out',
            }}
          >
            <div className="rh-pain-row">
              {painPoint.items.map((item, i) => (
                <div key={item.label} style={{ display: 'contents' }}>
                  <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 16,
                    flexShrink: 0,
                  }}>
                    {/* 원 */}
                    <div style={{
                      width: 180,
                      height: 180,
                      borderRadius: '50%',
                      background: CIRCLE_BG[item.color],
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 6,
                      padding: '0 12px',
                    }}>
                      <span style={{
                        color: CIRCLE_TEXT[item.color],
                        fontSize: 'clamp(22px, 2.8vw, 36px)',
                        fontWeight: 800,
                        lineHeight: 1.1,
                        fontFamily: font.family,
                        textAlign: 'center',
                        wordBreak: 'keep-all',
                      }}>
                        {item.value}
                      </span>
                      <span style={{
                        color: CIRCLE_TEXT[item.color],
                        fontSize: 13,
                        fontWeight: 500,
                        lineHeight: 1.4,
                        textAlign: 'center',
                        fontFamily: font.family,
                        opacity: 0.85,
                        wordBreak: 'keep-all',
                      }}>
                        {item.label}
                      </span>
                    </div>

                    {/* 캡션 */}
                    <p style={{
                      color: color.textSub,
                      fontSize: 14,
                      fontWeight: 500,
                      lineHeight: 1.6,
                      textAlign: 'center',
                      fontFamily: font.family,
                      margin: 0,
                      maxWidth: 200,
                    }}>
                      {item.caption}
                    </p>
                  </div>

                  {/* 연결선 */}
                  {i < painPoint.items.length - 1 && (
                    <div className="rh-pain-connector" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* 출처 */}
          <p style={{
            color: color.textSub,
            fontSize: 12,
            fontWeight: 500,
            margin: '32px 0 0',
            textAlign: 'right',
            fontFamily: font.family,
          }}>
            {painPoint.source}
          </p>
        </div>
      </section>
    </>
  );
}
