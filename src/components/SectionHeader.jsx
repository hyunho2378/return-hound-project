import { color, font, type as typeScale } from '../tokens/web.js';

export default function SectionHeader({ label, headline }) {
  return (
    <div>
      <p style={{
        color: color.brand,
        fontSize: typeScale.eyebrow.size,
        fontWeight: typeScale.eyebrow.weight,
        letterSpacing: typeScale.eyebrow.ls,
        lineHeight: typeScale.eyebrow.lh,
        textTransform: typeScale.eyebrow.transform,
        fontFamily: font.family,
        margin: 0,
        paddingBottom: '8px',
      }}>
        {label}
      </p>
      <h2 style={{
        color: color.text,
        fontSize: typeScale.h2.size,
        fontWeight: typeScale.h2.weight,
        lineHeight: typeScale.h2.lh,
        letterSpacing: typeScale.h2.ls,
        fontFamily: font.family,
        margin: 0,
        wordBreak: 'keep-all',
      }}>
        {headline}
      </h2>
    </div>
  );
}
