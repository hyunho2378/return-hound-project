import { color, font } from '../tokens/web.js';
import { useCountUp } from '../lib/useCountUp.js';

function parseStatValue(value) {
  const match = value.match(/^([\d,]+)(.*)$/);
  if (!match) return { numeric: null, suffix: '', raw: value };
  const suffix = match[2];
  if (suffix === '%') return { numeric: null, suffix: '', raw: value };
  return {
    numeric: parseInt(match[1].replace(/,/g, ''), 10),
    suffix,
    raw: value,
  };
}

function StatItem({ stat }) {
  const parsed = parseStatValue(stat.value);
  const [ref, count] = useCountUp(parsed.numeric ?? 0);

  const displayValue = parsed.numeric != null
    ? `${count.toLocaleString('ko-KR')}${parsed.suffix}`
    : parsed.raw;

  return (
    <div ref={ref} style={{ flex: 1, minWidth: 160, textAlign: 'center' }}>
      <div style={{
        color: color.brand,
        fontWeight: 800,
        fontSize: 'clamp(28px, 3.5vw, 48px)',
        fontFamily: font.family,
        lineHeight: 1.1,
        marginBottom: 8,
      }}>
        {displayValue}
      </div>
      <div style={{
        color: color.textSub,
        fontSize: 14,
        fontWeight: 500,
        fontFamily: font.family,
        lineHeight: 1.5,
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
        .rh-stat-sep { width: 1px; height: auto; align-self: stretch; background: ${color.border}; margin: 0 32px; flex-shrink: 0; }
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
