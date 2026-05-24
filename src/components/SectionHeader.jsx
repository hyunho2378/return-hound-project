import { color, font } from '../tokens/web.js';

export default function SectionHeader({ label, headline }) {
  return (
    <div>
      <p style={{
        color: color.brand,
        fontSize: 13,
        fontWeight: 800,
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
        fontFamily: font.family,
        margin: '0 0 12px',
      }}>
        {label}
      </p>
      <h2 style={{
        color: color.text,
        fontSize: 'clamp(24px, 3vw, 40px)',
        fontWeight: 800,
        lineHeight: 1.22,
        letterSpacing: '-0.02em',
        fontFamily: font.family,
        margin: 0,
      }}>
        {headline}
      </h2>
    </div>
  );
}
