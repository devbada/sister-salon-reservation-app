// Mood C — additional screens: 고객 / 디자이너 / 설정
// Exported as window.MoodPlayfulScreens so mood-playful.jsx can swap them in.

const SAMPLE_CUSTOMERS = [
  { id: 1, name: '김민지', phone: '010-2341-5678', hair: HAIR_PALETTE[1], visits: 12, lastVisit: '2026.05.02', favorite: '커트', vip: true },
  { id: 2, name: '이서연', phone: '010-7782-3344', hair: HAIR_PALETTE[3], visits: 8,  lastVisit: '2026.04.28', favorite: '뿌리염색' },
  { id: 3, name: '박지우', phone: '010-4429-1122', hair: HAIR_PALETTE[4], visits: 21, lastVisit: '2026.05.10', favorite: '디지털 펌', vip: true },
  { id: 4, name: '최유나', phone: '010-1023-9988', hair: HAIR_PALETTE[0], visits: 5,  lastVisit: '2026.05.11', favorite: '커트 + 클리닉' },
  { id: 5, name: '정하늘', phone: '010-9981-7766', hair: HAIR_PALETTE[6], visits: 3,  lastVisit: '2026.03.21', favorite: '트리트먼트' },
  { id: 6, name: '윤소영', phone: '010-3344-5566', hair: HAIR_PALETTE[5], visits: 17, lastVisit: '2026.05.08', favorite: '전체염색', vip: true },
  { id: 7, name: '강지민', phone: '010-2255-8899', hair: HAIR_PALETTE[2], visits: 6,  lastVisit: '2026.04.14', favorite: '펌' },
];

const SAMPLE_DESIGNERS = [
  { id: 1, name: '수진', role: '원장', specialty: ['커트','컬러'],     todayBookings: 5, weekBookings: 28, active: true,  signature: HAIR_PALETTE[7], yearsExp: 12 },
  { id: 2, name: '하영', role: '디자이너', specialty: ['펌','스타일링'], todayBookings: 3, weekBookings: 18, active: true,  signature: HAIR_PALETTE[4], yearsExp: 5 },
  { id: 3, name: '민재', role: '스태프', specialty: ['샴푸','클리닉'],   todayBookings: 0, weekBookings: 6,  active: false, signature: HAIR_PALETTE[2], yearsExp: 2 },
];

// ============== 고객 ==============
function CustomersScreen({ c, Avatar }) {
  const [q, setQ] = React.useState('');
  const filtered = SAMPLE_CUSTOMERS.filter(x => !q || x.name.includes(q) || x.phone.includes(q));

  return (
    <div style={{ position:'absolute', inset:0, paddingTop: 54, overflow:'hidden' }}>
      <div style={{ height: '100%', overflowY:'auto', paddingBottom: 130 }}>
        {/* Header */}
        <div style={{ padding: '14px 20px 14px' }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
            <div>
              <div style={{ fontSize: 13, color: c.sub, fontWeight: 600 }}>총 {SAMPLE_CUSTOMERS.length}명</div>
              <div style={{ fontSize: 26, fontWeight: 800, letterSpacing:'-0.03em', marginTop: 4, color: c.ink }}>우리 단골들</div>
            </div>
            <button style={{ width: 44, height: 44, borderRadius: 22, background: c.ink, color: c.mint, border: 'none', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer' }}>
              <Icon name="plus" size={20} stroke={2.4} color={c.mint}/>
            </button>
          </div>
        </div>

        {/* Search */}
        <div style={{ padding: '0 20px 14px' }}>
          <div style={{ background: c.card, border:`1px solid ${c.line}`, borderRadius: 16, padding: '10px 14px', display:'flex', alignItems:'center', gap: 10 }}>
            <Icon name="search" size={18} color={c.sub}/>
            <input value={q} onChange={e=>setQ(e.target.value)} placeholder="이름 또는 전화번호" style={{ flex:1, border:'none', outline:'none', background:'transparent', fontSize: 14, color: c.ink }}/>
          </div>
        </div>

        {/* Filter chips */}
        <div style={{ padding: '0 20px 14px', display:'flex', gap: 6, overflowX:'auto' }}>
          {[
            { label: '전체', n: SAMPLE_CUSTOMERS.length, on: true },
            { label: 'VIP', n: SAMPLE_CUSTOMERS.filter(x=>x.vip).length },
            { label: '이번 달 방문', n: 4 },
            { label: '신규', n: 1 },
          ].map(f => (
            <button key={f.label} style={{
              padding: '8px 14px', borderRadius: 999,
              background: f.on ? c.ink : c.card,
              color: f.on ? c.mint : c.ink,
              border: f.on ? 'none' : `1px solid ${c.line}`,
              fontSize: 12, fontWeight: 700, cursor:'pointer', whiteSpace:'nowrap',
              display:'flex', alignItems:'center', gap: 5,
            }}>
              {f.label} <span style={{ opacity: 0.6 }}>{f.n}</span>
            </button>
          ))}
        </div>

        {/* List */}
        <div style={{ padding: '0 20px', display:'flex', flexDirection:'column', gap: 10 }}>
          {filtered.map(x => (
            <div key={x.id} style={{
              background: c.card, border:`1px solid ${c.line}`, borderRadius: 20,
              padding: '14px 16px', display:'flex', alignItems:'center', gap: 12,
            }}>
              <Avatar hair={x.hair} size={48}/>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display:'flex', alignItems:'center', gap: 6 }}>
                  <span style={{ fontSize: 15, fontWeight: 700, color: c.ink, letterSpacing:'-0.02em' }}>{x.name}</span>
                  {x.vip && <span style={{ fontSize: 9, fontWeight: 800, color: c.peachInk, background: c.peachBg, padding: '2px 6px', borderRadius: 999, letterSpacing: '0.04em' }}>VIP</span>}
                </div>
                <div style={{ fontSize: 12, color: c.sub, marginTop: 2, fontVariantNumeric:'tabular-nums' }}>{x.phone}</div>
                <div style={{ display:'flex', gap: 6, marginTop: 8, flexWrap:'wrap' }}>
                  <span style={{ fontSize: 10, fontWeight: 700, background: c.bg2, color: c.sub, padding: '3px 8px', borderRadius: 999, border:`1px solid ${c.line}`, display:'inline-flex', alignItems:'center', gap: 4 }}>
                    <span style={{ width: 6, height: 6, borderRadius: 3, background: x.hair.hex }}></span>{x.hair.name}
                  </span>
                  <span style={{ fontSize: 10, fontWeight: 700, background: c.mintBg, color: c.mintInk, padding: '3px 8px', borderRadius: 999 }}>방문 {x.visits}회</span>
                </div>
              </div>
              <div style={{ textAlign:'right' }}>
                <div style={{ fontSize: 10, color: c.sub, fontWeight: 600 }}>최근 방문</div>
                <div style={{ fontSize: 11.5, color: c.ink, fontWeight: 700, marginTop: 2, fontVariantNumeric: 'tabular-nums' }}>{x.lastVisit.slice(5)}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============== 디자이너 ==============
function DesignersScreen({ c, Avatar }) {
  return (
    <div style={{ position:'absolute', inset:0, paddingTop: 54, overflow:'hidden' }}>
      <div style={{ height: '100%', overflowY:'auto', paddingBottom: 130 }}>
        <div style={{ padding: '14px 20px 18px' }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
            <div>
              <div style={{ fontSize: 13, color: c.sub, fontWeight: 600 }}>{SAMPLE_DESIGNERS.filter(d=>d.active).length}명 근무 중</div>
              <div style={{ fontSize: 26, fontWeight: 800, letterSpacing:'-0.03em', marginTop: 4, color: c.ink }}>디자이너</div>
            </div>
            <button style={{ width: 44, height: 44, borderRadius: 22, background: c.ink, color: c.mint, border: 'none', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer' }}>
              <Icon name="plus" size={20} stroke={2.4} color={c.mint}/>
            </button>
          </div>
        </div>

        {/* Cards */}
        <div style={{ padding: '0 20px', display:'flex', flexDirection:'column', gap: 12 }}>
          {SAMPLE_DESIGNERS.map(d => (
            <div key={d.id} style={{
              background: c.card, border:`1px solid ${c.line}`, borderRadius: 24,
              padding: 18, opacity: d.active ? 1 : 0.6,
              position:'relative', overflow:'hidden',
            }}>
              {/* Top row */}
              <div style={{ display:'flex', alignItems:'center', gap: 14 }}>
                <Avatar hair={d.signature} size={56}/>
                <div style={{ flex: 1 }}>
                  <div style={{ display:'flex', alignItems:'center', gap: 6 }}>
                    <span style={{ fontSize: 18, fontWeight: 800, color: c.ink, letterSpacing:'-0.02em' }}>{d.name}</span>
                    <span style={{ fontSize: 10, fontWeight: 700, color: c.lilacInk, background: c.lilacBg, padding: '2px 7px', borderRadius: 999 }}>{d.role}</span>
                  </div>
                  <div style={{ fontSize: 12, color: c.sub, marginTop: 3 }}>경력 {d.yearsExp}년</div>
                </div>
                {/* Toggle */}
                <div style={{
                  width: 44, height: 26, borderRadius: 13, padding: 3,
                  background: d.active ? c.mint : c.gray, position:'relative',
                  cursor:'pointer', transition:'background 0.2s',
                }}>
                  <div style={{
                    width: 20, height: 20, borderRadius: 10, background: '#fff',
                    transform: d.active ? 'translateX(18px)' : 'translateX(0)',
                    transition: 'transform 0.2s', boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
                  }}></div>
                </div>
              </div>

              {/* Specialty chips */}
              <div style={{ display:'flex', gap: 6, marginTop: 14, flexWrap:'wrap' }}>
                {d.specialty.map(s => (
                  <span key={s} style={{ fontSize: 11, fontWeight: 700, color: c.ink, background: c.bg2, border:`1px solid ${c.line}`, padding: '5px 11px', borderRadius: 999 }}>{s}</span>
                ))}
              </div>

              {/* Stats */}
              <div style={{ display:'flex', gap: 10, marginTop: 14 }}>
                <div style={{ flex: 1, background: c.mintBg, borderRadius: 14, padding: '10px 12px' }}>
                  <div style={{ fontSize: 10, color: c.mintInk, fontWeight: 700, opacity: 0.8 }}>오늘</div>
                  <div style={{ fontSize: 22, fontWeight: 800, color: c.mintInk, letterSpacing:'-0.03em', marginTop: 2 }}>{d.todayBookings}<span style={{ fontSize: 11, marginLeft: 3, opacity: 0.7 }}>건</span></div>
                </div>
                <div style={{ flex: 1, background: c.peachBg, borderRadius: 14, padding: '10px 12px' }}>
                  <div style={{ fontSize: 10, color: c.peachInk, fontWeight: 700, opacity: 0.8 }}>이번 주</div>
                  <div style={{ fontSize: 22, fontWeight: 800, color: c.peachInk, letterSpacing:'-0.03em', marginTop: 2 }}>{d.weekBookings}<span style={{ fontSize: 11, marginLeft: 3, opacity: 0.7 }}>건</span></div>
                </div>
              </div>

              {!d.active && (
                <div style={{ position:'absolute', top: 14, right: 14, fontSize: 10, fontWeight: 800, color: c.sub, background: c.grayBg, padding: '4px 9px', borderRadius: 999, letterSpacing:'0.04em' }}>휴무</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============== 설정 ==============
function SettingsScreenFull({ c }) {
  const sections = [
    {
      group: '살롱 운영',
      items: [
        { icon: 'clock',   title: '영업시간', sub: '평일 10:00 - 20:00', bg: c.peachBg, ink: c.peachInk },
        { icon: 'calendar',title: '휴일 관리', sub: '이번 달 휴일 2일', bg: c.mintBg, ink: c.mintInk },
        { icon: 'scissors',title: '서비스 메뉴', sub: '8개 등록', bg: c.lilacBg, ink: c.lilacInk },
      ],
    },
    {
      group: '데이터',
      items: [
        { icon: 'arrowDown', title: '내보내기', sub: 'Excel · CSV', bg: c.mintBg, ink: c.mintInk },
        { icon: 'sparkle',   title: '클라우드 백업', sub: 'iCloud · 매일 자동', bg: c.lilacBg, ink: c.lilacInk, badge: 'ON' },
        { icon: 'filter',    title: '통계 및 분석', sub: '예약 · 매출 · 디자이너', bg: c.peachBg, ink: c.peachInk },
      ],
    },
    {
      group: '보안',
      items: [
        { icon: 'user',  title: '앱 잠금', sub: 'Face ID + PIN 6자리', bg: c.roseBg, ink: c.roseInk, badge: 'ON' },
        { icon: 'bell',  title: '알림 설정', sub: '예약 30분 전 알림', bg: c.mintBg, ink: c.mintInk },
      ],
    },
    {
      group: '기타',
      items: [
        { icon: 'note',     title: '앱 정보', sub: 'v2.4.1', bg: c.grayBg, ink: c.grayInk },
        { icon: 'phone',    title: '고객 지원', sub: '문의하기 · FAQ', bg: c.grayBg, ink: c.grayInk },
      ],
    },
  ];

  return (
    <div style={{ position:'absolute', inset:0, paddingTop: 54, overflowY: 'auto', paddingBottom: 130 }}>
      {/* Header */}
      <div style={{ padding: '14px 20px 18px' }}>
        <div style={{ fontSize: 13, color: c.sub, fontWeight: 600 }}>설정</div>
        <div style={{ fontSize: 26, fontWeight: 800, letterSpacing:'-0.03em', marginTop: 4, color: c.ink }}>살롱 관리</div>
      </div>

      {/* Owner card */}
      <div style={{ margin: '0 20px 22px', padding: 16, background: c.ink, borderRadius: 22, color: '#fff', display:'flex', alignItems:'center', gap: 14, position:'relative', overflow:'hidden' }}>
        <div style={{ width: 52, height: 52, borderRadius: 26, background: `radial-gradient(circle at 35% 30%, color-mix(in oklab, ${HAIR_PALETTE[7].hex} 75%, white), ${HAIR_PALETTE[7].hex} 50%, color-mix(in oklab, ${HAIR_PALETTE[7].hex} 75%, black))`, boxShadow: '0 0 0 2px #fff' }}></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 16, fontWeight: 800, letterSpacing:'-0.02em' }}>수진 원장님</div>
          <div style={{ fontSize: 12, opacity: 0.7, marginTop: 2 }}>언니들의 미용실 · 운영 중</div>
        </div>
        <button style={{ background: c.mint, color: c.ink, border:'none', borderRadius: 999, padding: '8px 14px', fontSize: 12, fontWeight: 800, cursor:'pointer' }}>편집</button>
        <div style={{ position:'absolute', top: -20, right: -20, width: 70, height: 70, borderRadius: 35, background: 'rgba(134,212,176,0.15)' }}></div>
      </div>

      {/* Setting groups */}
      <div style={{ padding: '0 20px', display:'flex', flexDirection:'column', gap: 22 }}>
        {sections.map(g => (
          <div key={g.group}>
            <div style={{ fontSize: 11, fontWeight: 700, color: c.sub, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8, paddingLeft: 4 }}>{g.group}</div>
            <div style={{ background: c.card, borderRadius: 20, border:`1px solid ${c.line}`, overflow:'hidden' }}>
              {g.items.map((it, i, arr) => (
                <button key={it.title} style={{
                  width: '100%', padding: '14px 16px', display:'flex', alignItems:'center', gap: 12,
                  background: 'transparent', border: 'none',
                  borderBottom: i === arr.length-1 ? 'none' : `1px solid ${c.line}`,
                  cursor:'pointer', textAlign:'left',
                }}>
                  <div style={{ width: 38, height: 38, borderRadius: 12, background: it.bg, color: it.ink, display:'flex', alignItems:'center', justifyContent:'center', flexShrink: 0 }}>
                    <Icon name={it.icon} size={18} stroke={2}/>
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 14.5, fontWeight: 700, color: c.ink, letterSpacing:'-0.01em' }}>{it.title}</div>
                    <div style={{ fontSize: 11.5, color: c.sub, marginTop: 2 }}>{it.sub}</div>
                  </div>
                  {it.badge && <span style={{ fontSize: 10, fontWeight: 800, color: c.mintInk, background: c.mintBg, padding: '3px 8px', borderRadius: 999, letterSpacing:'0.05em' }}>{it.badge}</span>}
                  <Icon name="chevronRight" size={18} color={c.sub}/>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div style={{ textAlign:'center', padding: '24px 0 0', fontSize: 11, color: c.sub }}>언니들의 미용실 · v2.4.1</div>
    </div>
  );
}

window.MoodPlayfulScreens = { CustomersScreen, DesignersScreen, SettingsScreenFull };
