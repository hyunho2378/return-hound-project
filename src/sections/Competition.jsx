import { color, font, layout } from '../tokens/web.js';
import { useReveal } from '../lib/useReveal.js';
import SectionHeader from '../components/SectionHeader.jsx';
import rh from '../data/returnhound.json';

const { competition } = rh;

const GOLD_VALS = new Set(['O', '무료']);

function cellStyle(val, isRHCol) {
  const isGold = GOLD_VALS.has(val);
  return {
    color:      isGold ? color.brand : color.chartInactive,
    fontWeight: isGold ? 700 : 500,
    fontSize:   14,
    fontFamily: font.family,
    textAlign:  'center',
  };
}

export default function Competition() {
  const [headerRef, headerVisible] = useReveal({ threshold: 0.1 });
  const [tableRef, tableVisible] = useReveal({ threshold: 0.05 });
  const [refRef, refVisible] = useReveal({ threshold: 0.1 });

  return (
    <>
      <style>{`
        .rh-comp-wrap { overflow-x: auto; -webkit-overflow-scrolling: touch; }
        .rh-comp-table { width: 100%; border-collapse: collapse; min-width: 580px; }
        .rh-comp-table th, .rh-comp-table td { padding: 13px 16px; border: 1px solid ${color.border}; }
        .rh-comp-table tr:hover td { background: rgba(255,255,255,0.02); }
        .rh-ref-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
        @media (max-width: 600px) {
          .rh-ref-grid { grid-template-columns: 1fr; }
        }
      `}</style>
      <section
        id="competition"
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
            <SectionHeader label="COMPETITION" headline={competition.headline} />
          </div>

          {/* 비교표 */}
          <div
            ref={tableRef}
            className="rh-comp-wrap"
            style={{
              opacity: tableVisible ? 1 : 0,
              transform: tableVisible ? 'none' : 'translateY(16px)',
              transition: 'opacity 0.6s ease-out, transform 0.6s ease-out',
              marginBottom: 32,
            }}
          >
            <table className="rh-comp-table">
              <thead>
                <tr>
                  {/* 기능 컬럼 헤더 */}
                  <th style={{
                    background: color.elevated,
                    color: color.textSub,
                    fontSize: 13,
                    fontWeight: 700,
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase',
                    textAlign: 'left',
                    borderColor: color.border,
                  }}>
                    기능
                  </th>
                  {competition.columns.map((col, i) => (
                    <th
                      key={col}
                      style={{
                        background: i === 0 ? color.brandSoft : color.elevated,
                        color:      i === 0 ? color.brand    : color.textSub,
                        fontSize: 13,
                        fontWeight: 700,
                        textAlign: 'center',
                        borderColor: i === 0 ? color.brand : color.border,
                        borderWidth: i === 0 ? 2 : 1,
                        fontFamily: font.family,
                      }}
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {competition.rows.map((row) => (
                  <tr key={row.feature}>
                    <td style={{
                      color: color.text,
                      fontSize: 14,
                      fontWeight: 500,
                      fontFamily: font.family,
                      background: 'transparent',
                      borderColor: color.border,
                    }}>
                      {row.feature}
                    </td>
                    {row.values.map((val, i) => (
                      <td
                        key={i}
                        style={{
                          background: i === 0 ? 'rgba(245,197,24,0.05)' : 'transparent',
                          borderColor: i === 0 ? color.brand : color.border,
                          borderWidth: i === 0 ? 2 : 1,
                        }}
                      >
                        <span style={cellStyle(val, i === 0)}>{val}</span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 레퍼런스 카드 */}
          <div
            ref={refRef}
            className="rh-ref-grid"
            style={{
              opacity: refVisible ? 1 : 0,
              transform: refVisible ? 'none' : 'translateY(16px)',
              transition: 'opacity 0.6s ease-out, transform 0.6s ease-out',
            }}
          >
            {competition.references.map((ref) => (
              <div
                key={ref.name}
                style={{
                  background: color.card,
                  border: `1px solid ${color.border}`,
                  borderRadius: 12,
                  padding: '16px 20px',
                }}
              >
                <p style={{
                  color: color.brand,
                  fontSize: 14,
                  fontWeight: 700,
                  margin: '0 0 6px',
                  fontFamily: font.family,
                }}>
                  {ref.name}
                </p>
                <p style={{
                  color: color.textSub,
                  fontSize: 13,
                  fontWeight: 500,
                  lineHeight: 1.6,
                  margin: 0,
                  fontFamily: font.family,
                }}>
                  {ref.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
