export const color = {
  // 브랜드 (골드)
  brand:        '#F5C518',
  brandStrong:  '#D4A800',
  brandSoft:    'rgba(245,197,24,0.12)',
  danger:       '#FF4B4B',
  dangerStrong: '#E53E3E',
  // 다크 서피스
  bg:           '#141416',
  card:         '#1E1E22',
  elevated:     '#28282E',
  // 텍스트
  text:         '#FFFFFF',
  textSub:      '#8A8A9A',
  textMuted:    '#5A5A6A',
  // 보더/차트
  border:       '#2A2A32',
  borderHover:  '#3A3A45',
  chartInactive:'#9A9A9A',
  // 상태
  warn:         '#E5484D',
  ok:           '#10B981',
};

export const font = {
  family: "'Pretendard Variable', Pretendard, -apple-system, 'Apple SD Gothic Neo', system-ui, sans-serif",
};

export const type = {
  display: { size: 'clamp(44px,6.5vw,96px)', lh: 1.22, weight: 800, ls: '-0.04em' },
  h1:      { size: 'clamp(32px,4.5vw,64px)', lh: 1.22, weight: 800, ls: '-0.03em' },
  h2:      { size: 'clamp(26px,3.2vw,48px)', lh: 1.25, weight: 700, ls: '-0.02em' },
  h3:      { size: 'clamp(20px,1.9vw,28px)', lh: 1.35, weight: 700, ls: '-0.01em' },
  lead:    { size: 'clamp(16px,1.4vw,20px)', lh: 1.75, weight: 400 },
  body:    { size: '16px',                   lh: 1.78, weight: 400 },
  caption: { size: '13px',                   lh: 1.55, weight: 500 },
  eyebrow: { size: '19px', weight: 800, ls: '0.08em', transform: 'uppercase' },
};

export const layout = {
  container: '1440px',
  gut:       'clamp(80px, 10vw, 160px)',
  sectionY:  'clamp(100px, 14vh, 200px)',
  rLg: '24px', rMd: '16px', rSm: '8px',
};
