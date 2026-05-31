import { color, font, layout } from '../tokens/web.js';
import { useReveal } from '../lib/useReveal.js';
import { Search, FileCheck, ShieldAlert } from 'lucide-react';
import SectionHeader from '../components/SectionHeader.jsx';
import QuoteCard from '../components/QuoteCard.jsx';
import rh from '../data/returnhound.json';

const { overview } = rh;
const ICONS = [Search, FileCheck, ShieldAlert];

export default function ProjectOverview() {
  const [headerRef, headerVisible] = useReveal({ threshold: 0.1 });
  const [cardsRef, cardsVisible] = useReveal({ threshold: 0.05 });

  return (
    <>
      <style>{`
        .rh-features-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }
        @media (max-width: 768px) {
          .rh-features-grid { grid-template-columns: 1fr; }
        }
      `}</style>
      <section
        id="overview"
        style={{
          background: color.bg,
          fontFamily: font.family,
          padding: `${layout.sectionY} ${layout.gut}`,
        }}
      >
        <div style={{ maxWidth: layout.container, margin: '0 auto' }}>
          {/* 헤더 + QuoteCard */}
          <div
            ref={headerRef}
            style={{
              opacity: headerVisible ? 1 : 0,
              transform: headerVisible ? 'none' : 'translateY(20px)',
              transition: 'opacity 0.6s ease-out, transform 0.6s ease-out',
              marginBottom: 40,
            }}
          >
            <SectionHeader label="OVERVIEW" headline="리턴 하운드란" />
          </div>

          <div
            style={{
              opacity: headerVisible ? 1 : 0,
              transform: headerVisible ? 'none' : 'translateY(20px)',
              transition: 'opacity 0.6s ease-out 120ms, transform 0.6s ease-out 120ms',
              marginBottom: 48,
              maxWidth: 760,
            }}
          >
            <QuoteCard text={overview.desc} />
          </div>

          {/* 피처 카드 그리드 */}
          <div ref={cardsRef} className="rh-features-grid">
            {overview.features.map((feature, i) => (
              <FeatureCard
                key={feature.name}
                feature={feature}
                Icon={ICONS[i]}
                visible={cardsVisible}
                delay={i * 100}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function FeatureCard({ feature, Icon, visible, delay }) {
  return (
    <div
      style={{
        background: color.card,
        borderRadius: 16,
        border: `1px solid ${color.border}`,
        padding: 24,
        opacity: visible ? 1 : 0,
        transform: visible ? 'none' : 'translateY(20px)',
        transition: `opacity 0.6s ease-out ${delay}ms, transform 0.6s ease-out ${delay}ms, border-color 200ms`,
        cursor: 'default',
      }}
      onMouseEnter={(e) => (e.currentTarget.style.borderColor = color.borderHover)}
      onMouseLeave={(e) => (e.currentTarget.style.borderColor = color.border)}
    >
      <div style={{ marginBottom: 16 }}>
        <Icon size={28} color={color.brand} strokeWidth={1.8} />
      </div>
      <h3 style={{
        color: color.text,
        fontSize: 18,
        fontWeight: 700,
        lineHeight: 1.3,
        margin: '0 0 8px',
        fontFamily: font.family,
      }}>
        {feature.name}
      </h3>
      <p style={{
        color: color.textSub,
        fontSize: 15,
        fontWeight: 500,
        lineHeight: 1.65,
        margin: 0,
        fontFamily: font.family,
      }}>
        {feature.desc}
      </p>
    </div>
  );
}
