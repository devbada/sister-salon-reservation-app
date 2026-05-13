// Mood C: Playful Mint+Peach — rounded chunky, friendly avatars, mint primary
function MoodPlayful() {
  const [tab, setTab] = React.useState('reservations');
  const [modal, setModal] = React.useState(false);

  const c = {
    bg: '#F2FBF6',
    card: '#FFFFFF',
    ink: '#1F2D27',
    sub: '#6E7D74',
    line: '#E0EFE6',
    mint: '#86D4B0',
    mintBg: '#DBF3E6',
    mintInk: '#1F6B47',
    peach: '#FFB199',
    peachBg: '#FFE2D6',
    peachInk: '#A8401C',
    lilac: '#BFB0E8',
    lilacBg: '#ECE5FB',
    lilacInk: '#5C4AA8',
    rose: '#F58FA8',
    roseBg: '#FCDCE5',
    roseInk: '#A8254A',
    gray: '#C0CCC6',
    grayBg: '#E8EFEB',
    grayInk: '#5C6B63',
  };

  const statusStyle = {
    pending:   { bg: c.peachBg, ink: c.peachInk, dot: c.peach, label: '대기중' },
    confirmed: { bg: c.mintBg,  ink: c.mintInk,  dot: c.mint,  label: '확정' },
    completed: { bg: c.lilacBg, ink: c.lilacInk, dot: c.lilac, label: '완료' },
    cancelled: { bg: c.grayBg,  ink: c.grayInk,  dot: c.gray,  label: '취소' },
    noshow:    { bg: c.roseBg,  ink: c.roseInk,  dot: c.rose,  label: '노쇼' },
  };

  const Chip = ({ status, size='md' }) => {
    const s = statusStyle[status];
    return (
      <span style={{ display:'inline-flex', alignItems:'center', gap:5, padding: size==='sm'?'4px 9px':'6px 12px', borderRadius: 999, background: s.bg, color: s.ink, fontSize: size==='sm'?11:12, fontWeight: 700 }}>
        <span style={{ width:6, height:6, borderRadius:3, background:s.dot }}></span>{s.label}
      </span>
    );
  };

  // Avatar = hair color swatch (color tells you who at a glance)
  const Avatar = ({ hair, size = 44 }) => {
    const hex = hair?.hex || '#888';
    return (
      <div style={{
        width: size, height: size, borderRadius: size/2,
        background: `radial-gradient(circle at 35% 30%, color-mix(in oklab, ${hex} 75%, white) 0%, ${hex} 45%, color-mix(in oklab, ${hex} 75%, black) 100%)`,
        flexShrink: 0,
        position: 'relative',
        boxShadow: `inset 0 -2px 4px rgba(0,0,0,0.18), 0 0 0 2px #fff, 0 0 0 3px ${hex}33`,
      }}>
        {/* Glossy highlight to suggest hair sheen */}
        <div style={{ position:'absolute', top: '14%', left: '22%', width: '32%', height: '14%', background: 'rgba(255,255,255,0.55)', borderRadius: '50%', filter: 'blur(1.5px)' }}></div>
      </div>
    );
  };

  const TabBar = () => (
    <div style={{
      position:'absolute', bottom: 18, left: 14, right: 14, height: 70,
      background: c.ink, borderRadius: 32, display:'flex', alignItems:'center', justifyContent:'space-around', padding: '0 6px', zIndex: 30,
      boxShadow: '0 12px 30px -8px rgba(31,45,39,0.35)',
    }}>
      {[
        { id: 'reservations', label: '예약', icon: 'calendar' },
        { id: 'customers', label: '고객', icon: 'user' },
        { id: 'designers', label: '디자이너', icon: 'users' },
        { id: 'settings', label: '설정', icon: 'settings' },
      ].map(t => {
        const on = tab === t.id;
        return (
          <button key={t.id} onClick={()=>setTab(t.id)} style={{
            display:'flex', flexDirection: on?'row':'column', alignItems:'center', justifyContent:'center', gap: on?6:3,
            background: on ? c.mint : 'transparent', border: 'none', cursor:'pointer',
            color: on ? c.ink : '#A8B8AE', height: 50, padding: on ? '0 16px' : '0 10px',
            borderRadius: on ? 25 : 0,
            fontSize: on?13:10, fontWeight: 700,
            transition: 'all 0.25s',
          }}>
            <Icon name={t.icon} size={on?18:20} stroke={2}/>
            {on && <span style={{ letterSpacing:'-0.01em' }}>{t.label}</span>}
            {!on && <span>{t.label}</span>}
          </button>
        );
      })}
    </div>
  );

  const TimelineEntry = ({ r, idx, total }) => {
    const s = statusStyle[r.status];
    return (
      <div style={{ display:'flex', gap: 14 }}>
        {/* Timeline column */}
        <div style={{ width: 50, display:'flex', flexDirection:'column', alignItems:'center', flexShrink: 0 }}>
          <div style={{ fontSize:13, fontWeight: 700, color: c.ink, letterSpacing: '-0.02em' }}>{r.time}</div>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: s.dot, marginTop: 6, border: '3px solid #fff', boxShadow: `0 0 0 1.5px ${s.dot}` }}></div>
          {idx < total-1 && <div style={{ flex: 1, width: 2, background: c.line, marginTop: 4, marginBottom: -4 }}></div>}
        </div>
        {/* Card */}
        <div style={{ flex: 1, minWidth: 0, paddingBottom: 14 }}>
          <div style={{ background: c.card, borderRadius: 22, padding: '14px 16px', border: `1px solid ${c.line}` }}>
            <div style={{ display:'flex', alignItems:'center', gap: 12 }}>
              <Avatar hair={r.hair} size={42}/>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display:'flex', alignItems:'baseline', gap:8 }}>
                  <div style={{ fontSize: 15, fontWeight: 700, color: c.ink, letterSpacing: '-0.02em' }}>{r.name}</div>
                  <div style={{ display:'inline-flex', alignItems:'center', gap:5, padding:'2px 8px 2px 6px', borderRadius:999, background: c.bg, border:`1px solid ${c.line}` }}>
                    <span style={{ width:8, height:8, borderRadius:4, background:r.hair.hex, boxShadow:'inset 0 -1px 1px rgba(0,0,0,0.2)' }}></span>
                    <span style={{ fontSize:10, fontWeight:700, color:c.sub, letterSpacing:'-0.01em' }}>{r.hair.name}</span>
                  </div>
                </div>
                <div style={{ fontSize: 12, color: c.sub, marginTop: 3, display:'flex', gap: 8, alignItems: 'center' }}>
                  <span>{r.service}</span>
                  <span style={{ width: 3, height: 3, borderRadius: 2, background: c.sub }}></span>
                  <span>{r.duration}분</span>
                </div>
              </div>
              <Chip status={r.status} size="sm"/>
            </div>
            {r.note && (
              <div style={{ marginTop: 10, padding: '8px 12px', background: c.peachBg, color: c.peachInk, borderRadius: 12, fontSize: 12, display:'flex', alignItems:'flex-start', gap: 6 }}>
                <Icon name="note" size={13} stroke={2}/> <span style={{ flex: 1 }}>{r.note}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const ReservationsScreen = () => (
    <div style={{ position: 'absolute', inset: 0, paddingTop: 54, overflow:'hidden' }}>
      <div style={{ height: '100%', overflowY: 'auto', paddingBottom: 130 }}>
        {/* Cute header */}
        <div style={{ padding: '14px 20px 16px' }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
            <div>
              <div style={{ fontSize: 13, color: c.sub, fontWeight: 600 }}>5월 12일 화요일 ☀</div>
              <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: '-0.03em', marginTop: 4, color: c.ink }}>오늘의 예약</div>
            </div>
            <button style={{ width: 44, height: 44, borderRadius: 22, background: c.card, border: `1px solid ${c.line}`, display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', position:'relative' }}>
              <Icon name="bell" size={19} stroke={2}/>
              <span style={{ position:'absolute', top: 8, right: 10, width: 8, height: 8, background: c.rose, borderRadius: 4, border: '2px solid #fff' }}></span>
            </button>
          </div>
        </div>

        {/* Hero stat card */}
        <div style={{ margin: '0 20px 18px', borderRadius: 24, padding: 18, background: `linear-gradient(135deg, ${c.mint} 0%, #B5E5C9 100%)`, color: c.ink, position:'relative', overflow:'hidden' }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, opacity: 0.7 }}>오늘 예약</div>
              <div style={{ fontSize: 44, fontWeight: 800, letterSpacing: '-0.04em', marginTop: 4, lineHeight: 1 }}>5<span style={{ fontSize: 18, marginLeft: 4 }}>건</span></div>
              <div style={{ display:'flex', gap: 14, marginTop: 14 }}>
                <div><div style={{ fontSize: 11, opacity: 0.7, fontWeight: 600 }}>확정</div><div style={{ fontSize: 18, fontWeight: 800 }}>2</div></div>
                <div style={{ width: 1, background: 'rgba(31,45,39,0.15)' }}></div>
                <div><div style={{ fontSize: 11, opacity: 0.7, fontWeight: 600 }}>대기</div><div style={{ fontSize: 18, fontWeight: 800 }}>1</div></div>
                <div style={{ width: 1, background: 'rgba(31,45,39,0.15)' }}></div>
                <div><div style={{ fontSize: 11, opacity: 0.7, fontWeight: 600 }}>완료</div><div style={{ fontSize: 18, fontWeight: 800 }}>1</div></div>
              </div>
            </div>
            <button onClick={()=>setModal(true)} style={{ width: 52, height: 52, borderRadius: 26, background: c.ink, border:'none', color: c.mint, display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer' }}>
              <Icon name="plus" size={22} stroke={2.4} color={c.mint}/>
            </button>
          </div>
          {/* Decorative circles */}
          <div style={{ position:'absolute', top: -30, right: -30, width: 100, height: 100, borderRadius: 50, background: 'rgba(255,255,255,0.25)' }}></div>
          <div style={{ position:'absolute', top: 20, right: -10, width: 40, height: 40, borderRadius: 20, background: 'rgba(255,255,255,0.2)' }}></div>
        </div>

        {/* Date strip */}
        <div style={{ display:'flex', gap: 8, padding: '0 20px 18px', overflowX:'auto' }}>
          {['10','11','12','13','14','15','16'].map((d, i) => {
            const wd = ['일','월','화','수','목','금','토'][i];
            const active = d === '12';
            return (
              <button key={d} style={{
                minWidth: 46, padding: '10px 4px',
                background: active ? c.ink : c.card,
                color: active ? '#fff' : c.ink,
                border: 'none',
                borderRadius: 18, display:'flex', flexDirection:'column', alignItems:'center', gap: 4, cursor:'pointer',
                boxShadow: active ? '0 6px 14px -4px rgba(31,45,39,0.3)' : 'none',
              }}>
                <span style={{ fontSize: 10, opacity: 0.7, fontWeight: 700 }}>{wd}</span>
                <span style={{ fontSize: 17, fontWeight: 800, letterSpacing:'-0.02em' }}>{d}</span>
                {active && <span style={{ width: 5, height: 5, borderRadius: 3, background: c.mint }}></span>}
              </button>
            );
          })}
        </div>

        {/* Timeline */}
        <div style={{ padding: '0 20px' }}>
          {SAMPLE_RESERVATIONS.map((r, i) => (
            <TimelineEntry key={r.id} r={r} idx={i} total={SAMPLE_RESERVATIONS.length}/>
          ))}
        </div>
      </div>
    </div>
  );

  const SettingsScreen = () => {
    const items = [
      { icon: 'sparkle', title: '보안', sub: 'PIN, Face ID', bg: c.lilacBg, ink: c.lilacInk },
      { icon: 'arrowDown', title: '데이터 관리', sub: '백업 및 내보내기', bg: c.mintBg, ink: c.mintInk },
      { icon: 'clock', title: '영업 설정', sub: '영업시간과 휴일', bg: c.peachBg, ink: c.peachInk },
      { icon: 'filter', title: '통계', sub: '예약 통계 및 분석', bg: c.roseBg, ink: c.roseInk },
    ];
    return (
      <div style={{ position:'absolute', inset:0, paddingTop: 54, overflowY: 'auto', paddingBottom: 130 }}>
        <div style={{ padding: '14px 20px 20px' }}>
          <div style={{ fontSize: 13, color: c.sub, fontWeight: 600 }}>설정</div>
          <div style={{ fontSize: 26, fontWeight: 800, letterSpacing:'-0.03em', marginTop: 4, color: c.ink }}>살롱 관리 ✂</div>
        </div>
        <div style={{ padding: '0 20px', display:'flex', flexDirection:'column', gap: 12 }}>
          {items.map((it, i) => (
            <button key={i} style={{
              background: c.card, border: `1px solid ${c.line}`, borderRadius: 22,
              padding: '18px 18px', display:'flex', alignItems:'center', gap: 14, cursor:'pointer', textAlign:'left',
            }}>
              <div style={{ width: 48, height: 48, borderRadius: 16, background: it.bg, color: it.ink, display:'flex', alignItems:'center', justifyContent:'center' }}>
                <Icon name={it.icon} size={22} stroke={2}/>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 16, fontWeight: 700, color: c.ink, letterSpacing:'-0.02em' }}>{it.title}</div>
                <div style={{ fontSize: 12.5, color: c.sub, marginTop: 2 }}>{it.sub}</div>
              </div>
              <Icon name="chevronRight" size={20} color={c.sub}/>
            </button>
          ))}
        </div>
      </div>
    );
  };

  const Modal = () => (
    <div style={{ position: 'absolute', inset: 0, background: 'rgba(31,45,39,0.45)', zIndex: 100, display:'flex', alignItems:'flex-end' }} onClick={()=>setModal(false)}>
      <div onClick={e=>e.stopPropagation()} style={{ width:'100%', background: c.bg, borderRadius: '32px 32px 0 0', padding: '14px 20px 32px', maxHeight: '88%', overflowY:'auto' }}>
        <div style={{ width: 40, height: 4, background: c.gray, borderRadius: 2, margin: '0 auto 18px' }}></div>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom: 18 }}>
          <div style={{ fontSize: 24, fontWeight: 800, letterSpacing:'-0.03em', color: c.ink }}>새 예약 만들기</div>
          <button onClick={()=>setModal(false)} style={{ width: 36, height: 36, borderRadius: 18, background: c.card, border: `1px solid ${c.line}`, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center' }}>
            <Icon name="x" size={18}/>
          </button>
        </div>

        <div style={{ background: c.card, borderRadius: 22, padding: 16, border: `1px solid ${c.line}`, marginBottom: 14 }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom: 10 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: c.ink }}>👤 고객</div>
            <button style={{ background: c.mintBg, color: c.mintInk, border:'none', borderRadius: 999, padding: '5px 11px', fontSize: 11, fontWeight: 700, cursor:'pointer' }}>기존 고객 찾기</button>
          </div>
          <input placeholder="이름" style={{ width:'100%', height: 44, padding: '0 14px', background: c.bg, border:`1px solid ${c.line}`, borderRadius: 14, fontSize: 14, outline:'none', marginBottom: 8 }}/>
          <input placeholder="010-0000-0000" style={{ width:'100%', height: 44, padding: '0 14px', background: c.bg, border:`1px solid ${c.line}`, borderRadius: 14, fontSize: 14, outline:'none', marginBottom: 14 }}/>
          <div style={{ fontSize: 12, fontWeight: 700, color: c.ink, marginBottom: 8, display:'flex', alignItems:'center', gap:6 }}>
            <span style={{ width:14, height:14, borderRadius:7, background:`conic-gradient(${HAIR_PALETTE.map(h=>h.hex).join(',')})` }}></span>
            머리 색상 <span style={{ color:c.sub, fontWeight:600, fontSize:11 }}>· 다크 브라운</span>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(8, 1fr)', gap: 8 }}>
            {HAIR_PALETTE.map((h, i) => {
              const sel = i === 1;
              return (
                <button key={h.name} title={h.name} style={{
                  aspectRatio:'1', borderRadius: '50%',
                  background: `radial-gradient(circle at 35% 30%, color-mix(in oklab, ${h.hex} 75%, white), ${h.hex} 50%, color-mix(in oklab, ${h.hex} 75%, black))`,
                  border: sel ? `2.5px solid ${c.ink}` : `2px solid #fff`,
                  boxShadow: sel ? `0 0 0 2px ${c.mint}, inset 0 -2px 3px rgba(0,0,0,0.2)` : `0 0 0 1px ${c.line}, inset 0 -2px 3px rgba(0,0,0,0.18)`,
                  cursor:'pointer', padding:0,
                }}></button>
              );
            })}
          </div>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap: 10, marginBottom: 14 }}>
          <div style={{ background: c.card, borderRadius: 18, padding: '12px 14px', border: `1px solid ${c.line}` }}>
            <div style={{ fontSize: 11, color: c.sub, fontWeight: 700, marginBottom: 4 }}>📅 날짜</div>
            <div style={{ fontSize: 15, fontWeight: 700, color: c.ink }}>5월 12일</div>
          </div>
          <div style={{ background: c.card, borderRadius: 18, padding: '12px 14px', border: `1px solid ${c.line}` }}>
            <div style={{ fontSize: 11, color: c.sub, fontWeight: 700, marginBottom: 4 }}>⏰ 시간</div>
            <div style={{ fontSize: 15, fontWeight: 700, color: c.ink }}>14:30</div>
          </div>
        </div>

        <div style={{ background: c.card, borderRadius: 22, padding: 16, border:`1px solid ${c.line}`, marginBottom: 18 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: c.ink, marginBottom: 10 }}>✂ 서비스</div>
          <div style={{ display:'flex', flexWrap:'wrap', gap: 6 }}>
            {['커트','뿌리염색','전체염색','펌','디지털펌','클리닉','드라이'].map((s,i) => (
              <button key={s} style={{ padding: '8px 14px', borderRadius: 999, background: i===0 ? c.ink : c.bg, color: i===0 ? c.mint : c.ink, border: i===0 ? 'none' : `1px solid ${c.line}`, fontSize: 13, fontWeight: 700, cursor:'pointer' }}>{s}</button>
            ))}
          </div>
        </div>

        <button style={{ width:'100%', height: 56, background: c.ink, color: c.mint, border:'none', borderRadius: 18, fontSize: 16, fontWeight: 800, cursor:'pointer', letterSpacing:'-0.02em' }}>예약 등록하기</button>
      </div>
    </div>
  );

  return (
    <PhoneShell bg={c.bg}>
      {tab === 'reservations' && <ReservationsScreen />}
      {tab === 'settings' && <SettingsScreen />}
      {tab === 'customers' && <div style={{ position:'absolute', inset:0, paddingTop:54, display:'flex', alignItems:'center', justifyContent:'center', color:c.sub, fontWeight: 600 }}>고객 관리</div>}
      {tab === 'designers' && <div style={{ position:'absolute', inset:0, paddingTop:54, display:'flex', alignItems:'center', justifyContent:'center', color:c.sub, fontWeight: 600 }}>디자이너 관리</div>}
      <TabBar />
      {modal && <Modal />}
    </PhoneShell>
  );
}
window.MoodPlayful = MoodPlayful;
