import { color, font, layout } from '../tokens/web.js';
import { useReveal } from '../lib/useReveal.js';
import SectionHeader from '../components/SectionHeader.jsx';
import BarChart from '../components/BarChart.jsx';
import LineChart from '../components/LineChart.jsx';
import rh from '../data/returnhound.json';

const { market } = rh;

export default function Market() {
  const [headerRef, headerVisible] = useReveal({ threshold: 0.1 });
  const [cardsRef, cardsVisible] = useReveal({ threshold: 0.05 });

  return (
    <>
      <style>{`
        .rh-market-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }
        @media (max-width: 900px) {
          .rh-market-grid { grid-template-columns: 1fr; }
        }
      `}</style>
      <section
        id="market"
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
              marginBottom: 40,
            }}
          >
            <SectionHeader label="MARKET BACKGROUND" headline={market.headline} />
          </div>

          <div ref={cardsRef} className="rh-market-grid">
            {market.charts.map((chart, i) => (
              <div
                key={chart.title}
                style={{
                  background: color.card,
                  borderRadius: 16,
                  border: `1px solid ${color.border}`,
                  padding: 24,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 16,
                  opacity: cardsVisible ? 1 : 0,
                  transform: cardsVisible ? 'none' : 'translateY(20px)',
                  transition: `opacity 0.6s ease-out ${i * 100}ms, transform 0.6s ease-out ${i * 100}ms`,
                }}
              >
                <p style={{
                  color: color.text,
                  fontSize: 13,
                  fontWeight: 700,
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                  margin: 0,
                  fontFamily: font.family,
                }}>
                  {chart.title}
                </p>

                {chart.type === 'line' ? (
                  <LineChart data={chart.data} unit={chart.unit} highlight={chart.highlight} />
                ) : (
                  <BarChart data={chart.data} unit={chart.unit} highlight={chart.highlight} />
                )}

                <p style={{
                  color: color.textSub,
                  fontSize: 12,
                  fontWeight: 500,
                  margin: 0,
                  textAlign: 'right',
                  fontFamily: font.family,
                }}>
                  {market.source}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
