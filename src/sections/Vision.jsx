import { color, font, layout } from '../tokens/web.js';
import { useReveal } from '../lib/useReveal.js';
import Logo from '../components/Logo.jsx';
import rh from '../data/returnhound.json';

const { vision, meta, team } = rh;
const m = team.members;

// credit 순서: 주현호, 김지연, 임지우, 한수빈, 여동규, 윤현아
const credits = `${meta.org} · ${meta.team}: ${[m[0], m[5], m[3], m[1], m[4], m[2]].map(p => p.name).join(', ')}`;

export default function Vision() {
  const [boxRef, boxVisible] = useReveal({ threshold: 0.2 });

  return (
    <section
      id="vision"
      style={{ background: color.bg, fontFamily: font.family, padding: `${layout.sectionY} ${layout.gut}` }}
    >
      <div style={{ maxWidth: layout.container, margin: '0 auto' }}>
        <div
          ref={boxRef}
          style={{
            opacity: boxVisible ? 1 : 0,
            transform: boxVisible ? 'none' : 'translateY(24px)',
            transition: 'opacity 0.9s ease-out, transform 0.9s ease-out',
            borderLeft: `4px solid ${color.brand}`,
            borderRadius: '0 20px 20px 0',
            background: `linear-gradient(135deg, rgba(245,197,24,0.11) 0%, rgba(20,20,22,0) 65%)`,
            padding: 'clamp(32px, 5vw, 64px)',
            display: 'flex',
            flexDirection: 'column',
            gap: 28,
          }}
        >
          {/* 로고 */}
          <Logo color="gold" width={44} />

          {/* 태그라인 */}
          <p style={{
            color: color.text,
            fontSize: 'clamp(20px, 3vw, 34px)',
            fontWeight: 800,
            lineHeight: 1.3,
            margin: 0,
            fontFamily: font.family,
            letterSpacing: '-0.02em',
          }}>
            "{vision.logoTagline}"
          </p>

          {/* 스테이트먼트 */}
          <p style={{
            color: color.textSub,
            fontSize: 'clamp(14px, 1.8vw, 18px)',
            fontWeight: 600,
            lineHeight: 1.8,
            margin: 0,
            fontFamily: font.family,
            maxWidth: 600,
          }}>
            {vision.statement}
          </p>

          {/* 구분선 */}
          <div style={{ width: 48, height: 1, background: color.border }} />

          {/* 크레딧 */}
          <p style={{
            color: color.textSub,
            fontSize: 12,
            fontWeight: 600,
            letterSpacing: '0.07em',
            margin: 0,
            fontFamily: font.family,
          }}>
            {credits}
          </p>
        </div>
      </div>
    </section>
  );
}
