// Desktop admin dashboard — shared palette, data, UI atoms & mini charts
// Reuses window.Icon + window.HAIR_PALETTE from shared.jsx

const DPAL = {
  bg:        '#F7FAF8',   // app canvas behind panels
  panel:     '#FFFFFF',
  ink:       '#16221C',
  sub:       '#6E7D74',
  faint:     '#9AA8A0',
  line:      '#E8EFEB',
  lineSoft:  '#F0F4F1',

  // brand
  mint:      '#2E9E6B',   // primary (buttons, active)
  mintSoft:  '#86D4B0',
  mintBg:    '#E4F5EC',
  mintInk:   '#1F6B47',

  peach:     '#FF8F66',
  peachBg:   '#FFEADF',
  peachInk:  '#B0481F',

  lilac:     '#9B86E0',
  lilacBg:   '#EDE7FB',
  lilacInk:  '#5C4AA8',

  rose:      '#F2718E',
  roseBg:    '#FCE0E7',
  roseInk:   '#A8254A',

  gold:      '#E0A93B',
  goldBg:    '#FBF0D8',
  goldInk:   '#946212',

  gray:      '#B8C4BD',
  grayBg:    '#EFF3F0',
  grayInk:   '#5C6B63',

  sidebar:   '#FFFFFF',   // light sidebar
  sidebarSub:'#8A988F',
};

const STATUS = {
  pending:   { label: '대기중', bg: DPAL.peachBg, ink: DPAL.peachInk, dot: DPAL.peach },
  confirmed: { label: '확정',   bg: DPAL.mintBg,  ink: DPAL.mintInk,  dot: DPAL.mint  },
  completed: { label: '완료',   bg: DPAL.lilacBg, ink: DPAL.lilacInk, dot: DPAL.lilac },
  cancelled: { label: '취소',   bg: DPAL.grayBg,  ink: DPAL.grayInk,  dot: DPAL.gray  },
  noshow:    { label: '노쇼',   bg: DPAL.roseBg,  ink: DPAL.roseInk,  dot: DPAL.rose  },
};

// ---- Extended sample data ----
const HP = window.HAIR_PALETTE;

const DESIGNERS = [
  { id: 1, name: '수진', role: '원장',     specialty: ['커트','컬러'],   active: true,  color: HP[7] },
  { id: 2, name: '하영', role: '디자이너', specialty: ['펌','스타일링'], active: true,  color: HP[4] },
  { id: 3, name: '민재', role: '스태프',   specialty: ['클리닉','샴푸'], active: false, color: HP[2] },
];

const SERVICES = ['커트','뿌리염색','전체염색','펌','디지털펌','클리닉','트리트먼트','드라이'];

// today's reservations (richer than mobile set)
const RES = [
  { id: 'R-1042', time: '10:00', end: '10:40', name: '김민지', phone: '010-2341-5678', service: '커트',          designer: '수진', status: 'completed', hair: HP[1], price: 25000 },
  { id: 'R-1043', time: '10:30', end: '12:00', name: '이서연', phone: '010-7782-3344', service: '뿌리염색',      designer: '하영', status: 'completed', hair: HP[3], price: 68000 },
  { id: 'R-1044', time: '11:30', end: '12:10', name: '윤소영', phone: '010-3344-5566', service: '드라이',        designer: '수진', status: 'confirmed', hair: HP[5], price: 22000 },
  { id: 'R-1045', time: '13:00', end: '15:30', name: '박지우', phone: '010-4429-1122', service: '디지털 펌',     designer: '하영', status: 'confirmed', hair: HP[4], price: 120000 },
  { id: 'R-1046', time: '14:00', end: '15:10', name: '최유나', phone: '010-1023-9988', service: '커트 + 클리닉', designer: '수진', status: 'pending',   hair: HP[0], price: 52000 },
  { id: 'R-1047', time: '15:30', end: '16:20', name: '강지민', phone: '010-2255-8899', service: '클리닉',        designer: '하영', status: 'pending',   hair: HP[2], price: 45000 },
  { id: 'R-1048', time: '16:30', end: '18:00', name: '정하늘', phone: '010-9981-7766', service: '전체염색',      designer: '수진', status: 'cancelled', hair: HP[6], price: 0 },
  { id: 'R-1049', time: '18:00', end: '18:50', name: '한가을', phone: '010-5512-3300', service: '트리트먼트',    designer: '하영', status: 'noshow',    hair: HP[3], price: 0 },
];

// statistics
const STAT_WEEK = [
  { d: '월', v: 18 }, { d: '화', v: 24 }, { d: '수', v: 21 },
  { d: '목', v: 30 }, { d: '금', v: 38 }, { d: '토', v: 44 }, { d: '일', v: 12 },
];
const STAT_SERVICE = [
  { label: '커트',     v: 34, color: DPAL.mint },
  { label: '염색',     v: 26, color: DPAL.peach },
  { label: '펌',       v: 18, color: DPAL.lilac },
  { label: '클리닉',   v: 14, color: DPAL.gold },
  { label: '기타',     v: 8,  color: DPAL.gray },
];
const STAT_HOURLY = [4,6,9,12,8,5,7,11,14,16,13,9]; // 10시~21시

// ---- UI atoms ----
function StatusChip({ status, size = 'md' }) {
  const s = STATUS[status];
  const pad = size === 'sm' ? '3px 9px' : '5px 11px';
  const fs = size === 'sm' ? 11.5 : 12.5;
  return (
    <span style={{ display:'inline-flex', alignItems:'center', gap:6, padding:pad, borderRadius:999, background:s.bg, color:s.ink, fontSize:fs, fontWeight:700, whiteSpace:'nowrap' }}>
      <span style={{ width:6, height:6, borderRadius:3, background:s.dot }}></span>{s.label}
    </span>
  );
}

function HairAvatar({ hair, size = 36, ring = true }) {
  const hex = hair?.hex || '#888';
  return (
    <div style={{
      width:size, height:size, borderRadius:'50%', flexShrink:0, position:'relative',
      background:`radial-gradient(circle at 35% 30%, color-mix(in oklab, ${hex} 78%, white) 0%, ${hex} 46%, color-mix(in oklab, ${hex} 72%, black) 100%)`,
      boxShadow: ring ? `inset 0 -2px 4px rgba(0,0,0,0.16), 0 0 0 2px #fff, 0 0 0 3px ${hex}26` : `inset 0 -2px 4px rgba(0,0,0,0.16)`,
    }}>
      <div style={{ position:'absolute', top:'15%', left:'24%', width:'30%', height:'13%', background:'rgba(255,255,255,0.55)', borderRadius:'50%', filter:'blur(1px)' }}></div>
    </div>
  );
}

function HairBadge({ hair }) {
  return (
    <span style={{ display:'inline-flex', alignItems:'center', gap:5, padding:'3px 9px 3px 7px', borderRadius:999, background:DPAL.lineSoft, border:`1px solid ${DPAL.line}` }}>
      <span style={{ width:8, height:8, borderRadius:4, background:hair.hex, boxShadow:'inset 0 -1px 1px rgba(0,0,0,0.2)' }}></span>
      <span style={{ fontSize:11, fontWeight:700, color:DPAL.sub }}>{hair.name}</span>
    </span>
  );
}

// ---- Mini charts (inline SVG) ----
function BarChart({ data, w = 420, h = 180, accent = DPAL.mint, highlight }) {
  const pad = { l: 8, r: 8, t: 14, b: 26 };
  const iw = w - pad.l - pad.r, ih = h - pad.t - pad.b;
  const max = Math.max(...data.map(d => d.v)) * 1.15;
  const bw = iw / data.length;
  return (
    <svg width={w} height={h} style={{ display:'block', width:'100%' }} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
      {[0.25,0.5,0.75,1].map(g => (
        <line key={g} x1={pad.l} x2={w-pad.r} y1={pad.t+ih*(1-g)} y2={pad.t+ih*(1-g)} stroke={DPAL.lineSoft} strokeWidth="1"/>
      ))}
      {data.map((d, i) => {
        const bh = (d.v / max) * ih;
        const x = pad.l + i*bw + bw*0.22;
        const bwi = bw*0.56;
        const hot = highlight === i;
        return (
          <g key={i}>
            <rect x={x} y={pad.t+ih-bh} width={bwi} height={bh} rx="5" fill={hot ? accent : DPAL.mintSoft}/>
            <text x={x+bwi/2} y={h-8} textAnchor="middle" fontSize="11" fontWeight="600" fill={DPAL.sub} fontFamily="Pretendard">{d.d}</text>
          </g>
        );
      })}
    </svg>
  );
}

function LineChart({ values, w = 420, h = 160, accent = DPAL.mint }) {
  const pad = { l: 8, r: 8, t: 14, b: 22 };
  const iw = w - pad.l - pad.r, ih = h - pad.t - pad.b;
  const max = Math.max(...values) * 1.2;
  const pts = values.map((v, i) => [pad.l + (i/(values.length-1))*iw, pad.t + ih - (v/max)*ih]);
  const path = pts.map((p,i) => (i===0?'M':'L') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
  const area = path + ` L ${pts[pts.length-1][0].toFixed(1)} ${pad.t+ih} L ${pts[0][0].toFixed(1)} ${pad.t+ih} Z`;
  return (
    <svg width={w} height={h} style={{ display:'block', width:'100%' }} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
      <defs>
        <linearGradient id="lcg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={accent} stopOpacity="0.22"/>
          <stop offset="100%" stopColor={accent} stopOpacity="0"/>
        </linearGradient>
      </defs>
      <path d={area} fill="url(#lcg)"/>
      <path d={path} fill="none" stroke={accent} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      {pts.map((p,i) => <circle key={i} cx={p[0]} cy={p[1]} r="3" fill="#fff" stroke={accent} strokeWidth="2"/>)}
    </svg>
  );
}

function DonutChart({ data, size = 168, thickness = 26 }) {
  const total = data.reduce((s,d) => s+d.v, 0);
  const r = (size - thickness) / 2;
  const cx = size/2, cy = size/2;
  const circ = 2 * Math.PI * r;
  let offset = 0;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <g transform={`rotate(-90 ${cx} ${cy})`}>
        {data.map((d, i) => {
          const frac = d.v/total;
          const seg = (
            <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke={d.color} strokeWidth={thickness}
              strokeDasharray={`${(circ*frac).toFixed(2)} ${circ.toFixed(2)}`} strokeDashoffset={(-offset).toFixed(2)} strokeLinecap="butt"/>
          );
          offset += circ*frac;
          return seg;
        })}
      </g>
      <text x={cx} y={cy-4} textAnchor="middle" fontSize="26" fontWeight="800" fill={DPAL.ink} fontFamily="Pretendard">{total}</text>
      <text x={cx} y={cy+16} textAnchor="middle" fontSize="11" fontWeight="600" fill={DPAL.sub} fontFamily="Pretendard">건</text>
    </svg>
  );
}

Object.assign(window, {
  DPAL, STATUS, DESIGNERS, SERVICES, RES, SERVICES,
  STAT_WEEK, STAT_SERVICE, STAT_HOURLY,
  StatusChip, HairAvatar, HairBadge, BarChart, LineChart, DonutChart,
});
