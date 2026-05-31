import { color, font, layout } from '../tokens/web.js';
import { useReveal } from '../lib/useReveal.js';
import SectionHeader from '../components/SectionHeader.jsx';
import rh from '../data/returnhound.json';

const { team } = rh;
const m = team.members;

// m[0]=주현호 CEO, m[1]=한수빈 COO, m[2]=윤현아 CPO
// m[3]=임지우 CMO, m[4]=여동규 CTO, m[5]=김지연 Visual

function OrgNode({ member, isLead }) {
  return (
    <div style={{
      background: isLead ? color.brandSoft : color.card,
      border: `1.5px solid ${isLead ? color.brand : color.border}`,
      borderRadius: 12,
      padding: '14px 16px',
      textAlign: 'center',
      width: 136,
      flexShrink: 0,
    }}>
      <p style={{
        color: isLead ? color.brand : color.text,
        fontSize: 15,
        fontWeight: 800,
        margin: '0 0 4px',
        fontFamily: font.family,
      }}>
        {member.name}
      </p>
      <p style={{
        color: isLead ? color.brand : color.textSub,
        fontSize: 9,
        fontWeight: 700,
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        margin: '0 0 8px',
        fontFamily: font.family,
      }}>
        {member.role}
      </p>
      <p style={{
        color: color.textSub,
        fontSize: 11,
        fontWeight: 500,
        margin: 0,
        fontFamily: font.family,
        lineHeight: 1.4,
        wordBreak: 'keep-all',
      }}>
        {member.desc}
      </p>
    </div>
  );
}

function VLine({ height = 28 }) {
  return <div style={{ width: 0, height, borderLeft: `2px dashed ${color.border}` }} />;
}

export default function Team() {
  const [headerRef, headerVisible] = useReveal({ threshold: 0.1 });
  const [chartRef, chartVisible] = useReveal({ threshold: 0.05 });

  return (
    <>
      <style>{`
        .rh-team-scroll { overflow-x: auto; -webkit-overflow-scrolling: touch; }
        .rh-team-chart { display: flex; flex-direction: column; align-items: center; min-width: 452px; }
        .rh-team-branch { position: relative; width: 452px; height: 36px; flex-shrink: 0; }
        .rh-team-row3 { display: flex; gap: 22px; align-items: flex-start; }
      `}</style>
      <section
        id="team"
        style={{
          background: color.bg,
          fontFamily: font.family,
          padding: `${layout.sectionY} ${layout.gut}`,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* LUCID 워터마크 */}
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          fontSize: 'clamp(72px, 16vw, 180px)',
          fontWeight: 900,
          color: 'rgba(255,255,255,0.022)',
          letterSpacing: '0.22em',
          pointerEvents: 'none',
          userSelect: 'none',
          whiteSpace: 'nowrap',
          fontFamily: font.family,
          zIndex: 0,
        }}>
          LUCID
        </div>

        <div style={{ maxWidth: layout.container, margin: '0 auto', position: 'relative', zIndex: 1 }}>
          {/* 헤더 */}
          <div
            ref={headerRef}
            style={{
              opacity: headerVisible ? 1 : 0,
              transform: headerVisible ? 'none' : 'translateY(20px)',
              transition: 'opacity 0.6s ease-out, transform 0.6s ease-out',
              marginBottom: 48,
            }}
          >
            <SectionHeader label="TEAM" headline="Team LUCID" />
            <p style={{ color: color.textSub, fontSize: 12, fontWeight: 700, letterSpacing: '0.08em', margin: '12px 0 0', fontFamily: font.family }}>
              {team.org}
            </p>
          </div>

          {/* 조직도 */}
          <div
            ref={chartRef}
            className="rh-team-scroll"
            style={{
              opacity: chartVisible ? 1 : 0,
              transform: chartVisible ? 'none' : 'translateY(20px)',
              transition: 'opacity 0.7s ease-out',
            }}
          >
            <div className="rh-team-chart">
              {/* CEO */}
              <OrgNode member={m[0]} isLead />
              <VLine />

              {/* COO */}
              <OrgNode member={m[1]} isLead />

              {/* COO → 3방향 브랜치 */}
              <div className="rh-team-branch">
                {/* 위 중앙 수직선 */}
                <div style={{ position: 'absolute', left: '50%', top: 0, height: 18, transform: 'translateX(-1px)', borderLeft: `2px dashed ${color.border}` }} />
                {/* 수평선: CMO center(15%) ~ CTO center(85%) */}
                <div style={{ position: 'absolute', top: 18, left: '15%', right: '15%', borderTop: `2px dashed ${color.border}` }} />
                {/* 드롭: CMO */}
                <div style={{ position: 'absolute', left: '15%', top: 18, height: 18, transform: 'translateX(-1px)', borderLeft: `2px dashed ${color.border}` }} />
                {/* 드롭: CPO 중앙 */}
                <div style={{ position: 'absolute', left: '50%', top: 18, height: 18, transform: 'translateX(-1px)', borderLeft: `2px dashed ${color.border}` }} />
                {/* 드롭: CTO */}
                <div style={{ position: 'absolute', right: '15%', top: 18, height: 18, transform: 'translateX(1px)', borderRight: `2px dashed ${color.border}` }} />
              </div>

              {/* 3열: CMO | CPO+Visual | CTO */}
              <div className="rh-team-row3">
                <OrgNode member={m[3]} />

                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <OrgNode member={m[2]} />
                  <VLine />
                  <OrgNode member={m[5]} />
                </div>

                <OrgNode member={m[4]} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
