import { color, font, layout } from '../tokens/web.js';
import { useReveal } from '../lib/useReveal.js';
import SectionHeader from '../components/SectionHeader.jsx';
import rh from '../data/returnhound.json';

const { revenueSim } = rh;

function parseRevenue(str) {
  return parseFloat(str.replace('억', ''));
}

const MAX_REVENUE = Math.max(...revenueSim.rows.map(r => parseRevenue(r.revenue)));

const UNIT_LABELS = { LTV: 'LTV', CAC: 'CAC', ratio: 'LTV / CAC', bep: 'BEP' };

export default function RevenueSim() {
  const [headerRef, headerVisible] = useReveal({ threshold: 0.1 });
  const [rowsRef, rowsVisible] = useReveal({ threshold: 0.05 });
  const [unitsRef, unitsVisible] = useReveal({ threshold: 0.1 });

  return (
    <section
      id="revenue"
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
          <SectionHeader label="REVENUE" headline={revenueSim.headline} />
        </div>

        {/* 성장 바 */}
        <div ref={rowsRef} style={{ display: 'flex', flexDirection: 'column', gap: 20, marginBottom: 48 }}>
          {revenueSim.rows.map((row, i) => {
            const pct = (Math.log(parseRevenue(row.revenue) + 1) / Math.log(MAX_REVENUE + 1)) * 100;
            return (
              <div
                key={row.year}
                style={{
                  opacity: rowsVisible ? 1 : 0,
                  transform: rowsVisible ? 'none' : 'translateY(12px)',
                  transition: `opacity 0.5s ease-out ${i * 80}ms, transform 0.5s ease-out ${i * 80}ms`,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 10 }}>
                  <span style={{
                    color: row.highlight ? color.brand : color.textSub,
                    fontSize: 12,
                    fontWeight: 800,
                    letterSpacing: '0.06em',
                    minWidth: 28,
                    fontFamily: font.family,
                  }}>
                    {row.year}
                  </span>
                  <span style={{
                    color: color.textSub,
                    fontSize: 12,
                    fontWeight: 500,
                    fontFamily: font.family,
                    minWidth: 56,
                  }}>
                    {row.sellers}
                  </span>
                  <span style={{
                    color: row.highlight ? color.brand : color.text,
                    fontSize: row.highlight ? 22 : 16,
                    fontWeight: row.highlight ? 800 : 600,
                    fontFamily: font.family,
                    marginLeft: 'auto',
                  }}>
                    {row.revenue}
                  </span>
                </div>
                <div style={{ background: color.elevated, borderRadius: 4, height: row.highlight ? 10 : 6, overflow: 'hidden' }}>
                  <div style={{
                    width: rowsVisible ? `${pct}%` : '0%',
                    height: '100%',
                    background: row.highlight
                      ? `linear-gradient(90deg, ${color.brandStrong}, ${color.brand})`
                      : color.border,
                    borderRadius: 4,
                    transition: `width 0.9s ease-out ${i * 100 + 200}ms`,
                  }} />
                </div>
              </div>
            );
          })}
        </div>

        {/* 유닛 이코노믹스 */}
        <div
          ref={unitsRef}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 16,
            opacity: unitsVisible ? 1 : 0,
            transform: unitsVisible ? 'none' : 'translateY(16px)',
            transition: 'opacity 0.6s ease-out, transform 0.6s ease-out',
          }}
        >
          {Object.entries(revenueSim.unit).map(([key, val], i) => {
            const isHighlight = key === 'ratio';
            return (
              <div
                key={key}
                style={{
                  flex: '1 1 160px',
                  background: isHighlight ? color.brandSoft : color.card,
                  border: `1px solid ${isHighlight ? color.brand : color.border}`,
                  borderRadius: 12,
                  padding: '12px 16px',
                  textAlign: 'center',
                }}
              >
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
                  {UNIT_LABELS[key] ?? key}
                </span>
                <span style={{
                  color: isHighlight ? color.brand : color.text,
                  fontSize: isHighlight ? 28 : 20,
                  fontWeight: 800,
                  fontFamily: font.family,
                  lineHeight: 1.2,
                }}>
                  {val}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
