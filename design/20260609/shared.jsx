// Shared sample data + icon set + phone shell for all mood variants
const HAIR_PALETTE = [
  { name: '내추럴 블랙', hex: '#1A1612' },
  { name: '다크 브라운', hex: '#3D2418' },
  { name: '카라멜 브라운', hex: '#8B5A2E' },
  { name: '애쉬 블론드', hex: '#B8A788' },
  { name: '로즈 골드', hex: '#C88878' },
  { name: '레드 카퍼', hex: '#B04A2A' },
  { name: '라벤더', hex: '#9883B8' },
  { name: '민트 블루', hex: '#7BAFB0' },
];

const SAMPLE_RESERVATIONS = [
  { id: 1, time: '10:00', name: '김민지', phone: '010-2341', service: '커트', designer: '수진', status: 'confirmed', duration: 40, note: '', hair: HAIR_PALETTE[1] },
  { id: 2, time: '11:30', name: '이서연', phone: '010-7782', service: '뿌리염색', designer: '수진', status: 'confirmed', duration: 90, note: '지난번 톤 유지', hair: HAIR_PALETTE[3] },
  { id: 3, time: '13:30', name: '박지우', phone: '010-4429', service: '디지털 펌', designer: '수진', status: 'pending', duration: 150, note: '', hair: HAIR_PALETTE[4] },
  { id: 4, time: '16:30', name: '최유나', phone: '010-1023', service: '커트 + 클리닉', designer: '수진', status: 'completed', duration: 70, note: '', hair: HAIR_PALETTE[0] },
  { id: 5, time: '18:00', name: '정하늘', phone: '010-9981', service: '트리트먼트', designer: '수진', status: 'noshow', duration: 50, note: '', hair: HAIR_PALETTE[6] },
];

const STATUS_LABELS = {
  pending: '대기중',
  confirmed: '확정',
  completed: '완료',
  cancelled: '취소',
  noshow: '노쇼',
};

// Inline SVG icon set — simple stroked icons, no emoji
const Icon = ({ name, size = 20, stroke = 1.6, color = 'currentColor', fill = 'none' }) => {
  const p = { width: size, height: size, viewBox: '0 0 24 24', fill, stroke: color, strokeWidth: stroke, strokeLinecap: 'round', strokeLinejoin: 'round' };
  const paths = {
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></>,
    plus: <><path d="M12 5v14M5 12h14"/></>,
    user: <><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-7 8-7s8 3 8 7"/></>,
    users: <><circle cx="9" cy="8" r="4"/><path d="M2 21c0-3.5 3.5-6 7-6s7 2.5 7 6"/><path d="M16 4a4 4 0 0 1 0 8M22 21c0-3-2.5-5.5-5.5-6"/></>,
    scissors: <><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.12 15.88M14.47 14.48 20 20M8.12 8.12 12 12"/></>,
    settings: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    chevronRight: <><path d="M9 6l6 6-6 6"/></>,
    chevronDown: <><path d="M6 9l6 6 6-6"/></>,
    chevronLeft: <><path d="M15 6l-6 6 6 6"/></>,
    search: <><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></>,
    phone: <><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></>,
    x: <><path d="M18 6 6 18M6 6l12 12"/></>,
    check: <><path d="M20 6 9 17l-5-5"/></>,
    sparkle: <><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/></>,
    bell: <><path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></>,
    moreHorizontal: <><circle cx="5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="19" cy="12" r="1.4"/></>,
    note: <><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M9 14h6M9 18h4"/></>,
    arrowRight: <><path d="M5 12h14M13 5l7 7-7 7"/></>,
    arrowDown: <><path d="M12 5v14M5 12l7 7 7-7"/></>,
    filter: <><path d="M3 6h18M6 12h12M10 18h4"/></>,
  };
  return <svg {...p}>{paths[name]}</svg>;
};

// Status status visualization
const ChipColors = {
  // each variant overrides this
};

// iPhone frame shell — minimal status bar + home indicator
function PhoneShell({ children, bg = '#fff', barColor = '#0a0a0a' }) {
  return (
    <div style={{
      width: 393, height: 852, background: bg, position: 'relative',
      overflow: 'hidden', borderRadius: 0,
      fontFamily: 'Pretendard, -apple-system, system-ui, sans-serif',
      color: '#0a0a0a',
    }}>
      {/* Status bar */}
      <div style={{
        height: 54, padding: '14px 28px 0', display: 'flex',
        justifyContent: 'space-between', alignItems: 'flex-start',
        fontSize: 17, fontWeight: 600, color: barColor,
        position: 'relative', zIndex: 50,
      }}>
        <span>9:41</span>
        <div style={{ display: 'flex', gap: 6, alignItems: 'center', paddingTop: 4 }}>
          <svg width="18" height="11" viewBox="0 0 18 11" fill={barColor}><rect x="0" y="6" width="3" height="5" rx="1"/><rect x="5" y="3" width="3" height="8" rx="1"/><rect x="10" y="1" width="3" height="10" rx="1"/><rect x="15" y="0" width="3" height="11" rx="1"/></svg>
          <svg width="16" height="11" viewBox="0 0 16 11" fill="none" stroke={barColor} strokeWidth="1.5"><path d="M1 4a10 10 0 0 1 14 0M3.5 6.5a6.5 6.5 0 0 1 9 0M6 9a3 3 0 0 1 4 0" strokeLinecap="round"/></svg>
          <svg width="26" height="12" viewBox="0 0 26 12" fill="none"><rect x="0.5" y="0.5" width="22" height="11" rx="3" stroke={barColor}/><rect x="2" y="2" width="19" height="8" rx="2" fill={barColor}/><rect x="23.5" y="4" width="1.5" height="4" rx="0.5" fill={barColor}/></svg>
        </div>
      </div>
      {/* Dynamic island */}
      <div style={{
        position: 'absolute', top: 11, left: '50%', transform: 'translateX(-50%)',
        width: 122, height: 36, background: '#000', borderRadius: 20, zIndex: 60,
      }}></div>
      {children}
      {/* Home indicator */}
      <div style={{
        position: 'absolute', bottom: 8, left: '50%', transform: 'translateX(-50%)',
        width: 134, height: 5, background: barColor, opacity: 0.85, borderRadius: 3,
      }}></div>
    </div>
  );
}

Object.assign(window, { SAMPLE_RESERVATIONS, STATUS_LABELS, HAIR_PALETTE, Icon, PhoneShell });
