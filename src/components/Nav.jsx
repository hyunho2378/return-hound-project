import { color, font, layout } from '../tokens/web.js';
import Logo from './Logo.jsx';

const LINKS = [
  { label: 'Problem', href: '#problem' },
  { label: 'Solution', href: '#solution' },
  { label: 'Demo', href: '#demo' },
  { label: 'Business', href: '#business' },
  { label: 'Team', href: '#team' },
];

const DEMO_URL = 'https://seller-guard.vercel.app/';

export default function Nav() {
  return (
    <>
      <style>{`
        @media (max-width: 640px) {
          .rh-nav-links { display: none !important; }
        }
      `}</style>
    <nav
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        background: 'rgba(20,20,22,0.88)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderBottom: `1px solid ${color.border}`,
        fontFamily: font.family,
      }}
    >
      <div
        style={{
          maxWidth: layout.container,
          margin: '0 auto',
          padding: '0 clamp(40px,5vw,80px)',
          height: 64,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 24,
        }}
      >
        <a
          href="#hero"
          style={{
            textDecoration: 'none',
            flexShrink: 0,
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <Logo color="gold" width={28} />
        </a>

        <ul
          className="rh-nav-links"
          style={{
            display: 'flex',
            gap: 'clamp(16px,2.5vw,36px)',
            listStyle: 'none',
            margin: 0,
            padding: 0,
          }}
        >
          {LINKS.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                style={{
                  textDecoration: 'none',
                  fontSize: 13,
                  fontWeight: 500,
                  color: color.textSub,
                  letterSpacing: '-0.01em',
                  transition: 'color 0.18s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = color.text)}
                onMouseLeave={(e) => (e.currentTarget.style.color = color.textSub)}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={DEMO_URL}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            padding: '7px 16px',
            borderRadius: 100,
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: '0.01em',
            textDecoration: 'none',
            transition: 'opacity 0.18s',
            background: color.brand,
            color: '#141416',
            flexShrink: 0,
          }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.85')}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
        >
          데모 보기
        </a>
      </div>
    </nav>
    </>
  );
}
