import { color, font, type as t, layout } from '../tokens/web.js';
import { useReveal } from '../lib/useReveal.js';

const META = [
  { label: 'TEAM', value: '마카모예' },
  { label: 'PERIOD', value: '2026.03.29 — 04.06' },
  { label: 'PRESENTED', value: '2026.05.31' },
];

export default function ProjectOverview() {
  const [ref, visible] = useReveal({ threshold: 0.1 });

  return (
    <section
      id="overview"
      style={{
        background: color.white,
        fontFamily: font.family,
        padding: `${layout.sectionY} clamp(20px,5vw,80px)`,
      }}
    >
      <div style={{ maxWidth: layout.container, margin: '0 auto' }}>
        <div
          ref={ref}
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'none' : 'translateY(28px)',
            transition: 'opacity 0.7s ease-out, transform 0.7s ease-out',
          }}
        >
          <p
            style={{
              fontSize: t.eyebrow.size,
              fontWeight: t.eyebrow.weight,
              letterSpacing: t.eyebrow.ls,
              textTransform: t.eyebrow.transform,
              color: color.brand,
              margin: '0 0 24px',
            }}
          >
            Project Overview
          </p>

          <h2
            style={{
              fontSize: 'clamp(40px,5vw,80px)',
              fontWeight: 800,
              lineHeight: 1.22,
              letterSpacing: '-0.035em',
              color: color.ink,
              margin: '0 0 24px',
              maxWidth: '14ch',
            }}
          >
            We Rebuild the Local Currency Experience
          </h2>

          <p
            style={{
              fontSize: t.lead.size,
              fontWeight: t.lead.weight,
              lineHeight: t.lead.lh,
              color: color.inkMuted,
              margin: '0 0 28px',
              maxWidth: 540,
            }}
          >
            강릉시 지역화폐 강릉페이를 처음부터 다시 설계했습니다.
          </p>

          <div style={{ marginBottom: '56px', maxWidth: 640 }}>
            <p style={{ fontSize: t.body.size, lineHeight: t.body.lh, color: color.inkMuted, margin: '0 0 20px' }}>
              강릉페이는 10% 캐시백이라는 강력한 혜택에도 불구하고 시민의 일상 결제 수단으로 정착하지 못하고 있었습니다.
            </p>
            <p style={{ fontSize: t.body.size, lineHeight: t.body.lh, color: color.inkMuted, margin: '0 0 20px' }}>
              잔액 확인을 위해 앱을 실행해야 하는 구조와 충전과 환불 사이의 불균형한 위계, 캐시백과 잔액이 혼재된 정보 설계가 서비스 전반의 신뢰를 낮추고 있었습니다.
            </p>
            <p style={{ fontSize: t.body.size, lineHeight: t.body.lh, color: color.inkMuted, margin: 0 }}>
              무작정 기능을 추가하는 대신, 걷어내는 방향으로 접근해 정보 위계를 재설계하고 iOS와 Android 양 플랫폼에 맞게 디자인 시스템을 구현했습니다.
            </p>
          </div>

          <div style={{ display: 'flex', gap: 'clamp(24px,4vw,56px)', flexWrap: 'wrap' }}>
            {META.map(({ label, value }) => (
              <div key={label} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <span
                  style={{
                    fontSize: 10,
                    fontWeight: 700,
                    letterSpacing: '0em',
                    textTransform: 'uppercase',
                    color: color.inkFaint,
                  }}
                >
                  {label}
                </span>
                <span
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: color.inkMuted,
                    letterSpacing: '-0.01em',
                  }}
                >
                  {value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
