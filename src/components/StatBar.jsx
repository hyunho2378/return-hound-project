import { color, font } from '../tokens/web.js';

function StatItem({ stat }) {
  return (
    <div style={{ flex: '1 1 auto', textAlign: 'center', padding: '0 8px' }}>
      <div style={{
        color: color.brand,
        fontWeight: 800,
        fontSize: 'clamp(28px, 3.5vw, 48px)',
        fontFamily: font.family,
        lineHeight: 1.1,
        marginBottom: 8,
        whiteSpace: 'nowrap',
      }}>
        {stat.value}
      </div>
      <div style={{
        color: color.textSub,
        fontSize: 14,
        fontWeight: 500,
        fontFamily: font.family,
        lineHeight: 1.5,
        whiteSpace: 'nowrap',
      }}>
        {stat.label}
      </div>
    </div>
  );
}

export default function StatBar({ stats }) {
  return (
    <>
      <style>{`
        .rh-stat-bar { display: flex; flex-direction: row; align-items: flex-start; }
        .rh-stat-sep { width: 1px; height: auto; align-self: stretch; background: ${color.border}; margin: 0 clamp(24px,3vw,48px); flex-shrink: 0; }
        @media (max-width: 640px) {
          .rh-stat-bar { flex-direction: column; align-items: stretch; }
          .rh-stat-sep { width: auto; height: 1px; margin: 20px 0; }
        }
      `}</style>
      <div className="rh-stat-bar">
        {stats.map((stat, i) => (
          <div key={stat.value} style={{ display: 'contents' }}>
            <StatItem stat={stat} />
            {i < stats.length - 1 && <div className="rh-stat-sep" />}
          </div>
        ))}
      </div>
    </>
  );
}
