import { color, font } from '../tokens/web.js';

export default function QuoteCard({ text, sub }) {
  return (
    <div style={{
      background: color.card,
      borderLeft: `4px solid ${color.brand}`,
      borderRadius: 12,
      padding: 24,
      fontFamily: font.family,
    }}>
      <p style={{
        color: color.text,
        fontSize: 'clamp(15px,1.3vw,19px)',
        lineHeight: 1.7,
        margin: sub ? '0 0 10px' : 0,
        fontWeight: 600,
      }}>
        {text}
      </p>
      {sub && (
        <p style={{
          color: color.textSub,
          fontSize: 14,
          margin: 0,
          fontWeight: 500,
        }}>
          {sub}
        </p>
      )}
    </div>
  );
}
