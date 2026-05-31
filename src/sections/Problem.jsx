import { color, font, layout } from '../tokens/web.js';
import { useReveal } from '../lib/useReveal.js';
import SectionHeader from '../components/SectionHeader.jsx';
import rh from '../data/returnhound.json';

const { problem } = rh;

export default function Problem() {
  const [headerRef, headerVisible] = useReveal({ threshold: 0.1 });
  const [listRef, listVisible] = useReveal({ threshold: 0.05 });

  return (
    <section
      id="problem"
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
          <SectionHeader label="PROBLEM" headline={problem.headline} />
        </div>

        <div
          ref={listRef}
          style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 800, overflowWrap: 'break-word' }}
        >
          {problem.points.map((point, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                alignItems: 'stretch',
                background: color.card,
                borderRadius: 12,
                overflow: 'hidden',
                opacity: listVisible ? 1 : 0,
                transform: listVisible ? 'none' : 'translateY(16px)',
                transition: `opacity 0.55s ease-out ${i * 120}ms, transform 0.55s ease-out ${i * 120}ms`,
              }}
            >
              {/* 좌측 골드 바 */}
              <div style={{
                width: 4,
                flexShrink: 0,
                background: color.brand,
              }} />
              <p style={{
                color: color.text,
                fontSize: 17,
                lineHeight: 1.65,
                fontFamily: font.family,
                fontWeight: 500,
                wordBreak: 'keep-all',
                margin: 0,
                padding: '20px 24px',
              }}>
                {point}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
