import { color, font, layout } from '../tokens/web.js';
import { useParallax } from '../lib/useParallax.js';
import Logo from '../components/Logo.jsx';
import StatBar from '../components/StatBar.jsx';
import rh from '../data/returnhound.json';

const { hero, meta } = rh;

export default function Hero() {
  const titleRef = useParallax(0.06);

  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        minHeight: '90vh',
        background: color.bg,
        fontFamily: font.family,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {/* 상단 좌측 로고 */}
      <div style={{
        position: 'absolute',
        top: 32,
        left: 'clamp(40px, 5vw, 80px)',
      }}>
        <Logo color="gold" width={44} />
      </div>

      {/* 중앙 콘텐츠 */}
      <div style={{
        width: '100%',
        maxWidth: layout.container,
        padding: `${layout.sectionY} ${layout.gut}`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 32,
        textAlign: 'center',
      }}>
        <h1
          ref={titleRef}
          style={{
            color: color.text,
            fontSize: 'clamp(28px, 5vw, 64px)',
            fontWeight: 800,
            lineHeight: 1.2,
            letterSpacing: '-0.03em',
            fontFamily: font.family,
            margin: 0,
            wordBreak: 'keep-all',
          }}
        >
          {hero.title}
        </h1>

        <p style={{
          color: color.textSub,
          fontSize: 'clamp(16px, 1.4vw, 20px)',
          fontWeight: 500,
          lineHeight: 1.7,
          fontFamily: font.family,
          margin: 0,
        }}>
          {hero.slogan}
        </p>

        <div style={{ width: '100%', maxWidth: 820 }}>
          <StatBar stats={hero.stats} />
        </div>

        <CTAButton href={meta.demoUrl} label="MVP 체험하기" />
      </div>
    </section>
  );
}

function CTAButton({ href, label }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        height: 44,
        padding: '0 32px',
        borderRadius: 8,
        fontSize: 15,
        fontWeight: 700,
        letterSpacing: '-0.01em',
        textDecoration: 'none',
        background: color.brand,
        color: color.bg,
        fontFamily: font.family,
        transition: 'background 200ms',
      }}
      onMouseEnter={(e) => (e.currentTarget.style.background = color.brandStrong)}
      onMouseLeave={(e) => (e.currentTarget.style.background = color.brand)}
    >
      {label}
    </a>
  );
}
