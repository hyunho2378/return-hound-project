import { color, font, layout } from '../tokens/web.js';
import { useReveal } from '../lib/useReveal.js';
import { Cpu, Send, AlertTriangle } from 'lucide-react';
import SectionHeader from '../components/SectionHeader.jsx';
import rh from '../data/returnhound.json';

const { solution, overview } = rh;
const FEATURE_ICONS = [Cpu, Send, AlertTriangle];

export default function Solution() {
  const [headerRef, headerVisible] = useReveal({ threshold: 0.1 });
  const [flowRef, flowVisible] = useReveal({ threshold: 0.15 });
  const [cardsRef, cardsVisible] = useReveal({ threshold: 0.05 });

  return (
    <>
      <style>{`
        .rh-sol-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }
        .rh-sol-flow {
          display: flex;
          align-items: center;
          gap: 0;
          flex-wrap: nowrap;
          overflow-x: auto;
        }
        @media (max-width: 768px) {
          .rh-sol-grid { grid-template-columns: 1fr; }
        }
      `}</style>
      <section
        id="solution"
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
              marginBottom: 48,
            }}
          >
            <SectionHeader label="SOLUTION" headline={solution.headline} />
          </div>

          {/* 플로우 */}
          <div
            ref={flowRef}
            style={{
              opacity: flowVisible ? 1 : 0,
              transform: flowVisible ? 'none' : 'translateY(16px)',
              transition: 'opacity 0.6s ease-out, transform 0.6s ease-out',
              marginBottom: 48,
            }}
          >
            <div className="rh-sol-flow">
              {solution.flow.map((step, i) => {
                const isLast = i === solution.flow.length - 1;
                return (
                  <div key={step} style={{ display: 'flex', alignItems: 'center', flex: 1, minWidth: 0 }}>
                    <div style={{
                      flex: 1,
                      padding: '14px 12px',
                      background: isLast ? color.brand : color.card,
                      border: `1px solid ${isLast ? color.brand : color.border}`,
                      borderRadius: 10,
                      textAlign: 'center',
                      color: isLast ? color.bg : color.text,
                      fontSize: 14,
                      fontWeight: isLast ? 800 : 500,
                      fontFamily: font.family,
                      whiteSpace: 'nowrap',
                      minWidth: 0,
                    }}>
                      <span style={{
                        display: 'block',
                        color: isLast ? color.bg : color.brand,
                        fontSize: 11,
                        fontWeight: 800,
                        letterSpacing: '0.06em',
                        lineHeight: 1.4,
                        marginBottom: 4,
                      }}>
                        STEP {i + 1}
                      </span>
                      {step}
                    </div>
                    {!isLast && (
                      <div style={{
                        flexShrink: 0,
                        width: 24,
                        textAlign: 'center',
                        color: color.brand,
                        fontSize: 18,
                        fontWeight: 700,
                      }}>
                        →
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* 피처 카드 */}
          <div ref={cardsRef} className="rh-sol-grid">
            {overview.features.map((feature, i) => {
              const Icon = FEATURE_ICONS[i];
              return (
                <div
                  key={feature.name}
                  style={{
                    background: color.card,
                    borderRadius: 16,
                    border: `1px solid ${color.border}`,
                    padding: 28,
                    opacity: cardsVisible ? 1 : 0,
                    transform: cardsVisible ? 'none' : 'translateY(20px)',
                    transition: `opacity 0.6s ease-out ${i * 100}ms, transform 0.6s ease-out ${i * 100}ms, border-color 200ms`,
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.borderColor = color.borderHover)}
                  onMouseLeave={(e) => (e.currentTarget.style.borderColor = color.border)}
                >
                  <div style={{
                    width: 44,
                    height: 44,
                    borderRadius: 10,
                    background: color.brandSoft,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 20,
                  }}>
                    <Icon size={22} color={color.brand} strokeWidth={1.8} />
                  </div>
                  <h3 style={{
                    color: color.text,
                    fontSize: 17,
                    fontWeight: 700,
                    margin: '0 0 10px',
                    fontFamily: font.family,
                  }}>
                    {feature.name}
                  </h3>
                  <p style={{
                    color: color.textSub,
                    fontSize: 15,
                    fontWeight: 500,
                    lineHeight: 1.7,
                    overflowWrap: 'break-word',
                    margin: 0,
                    fontFamily: font.family,
                  }}>
                    {feature.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
