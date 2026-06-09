// Desktop admin shell — sidebar, topbar, routing, login, new-reservation modal
const { DPAL: AP } = window;

const NAV = [
  { id:'reservations', label:'예약 관리',  icon:'note' },
  { id:'calendar',     label:'캘린더',     icon:'calendar' },
  { id:'designers',    label:'디자이너',   icon:'users' },
  { id:'hours',        label:'영업시간',   icon:'clock' },
  { id:'statistics',   label:'통계',       icon:'filter' },
];

const PAGE_META = {
  reservations: { title:'예약 관리', sub:'오늘 8건의 예약이 있습니다' },
  calendar:     { title:'캘린더',    sub:'2026년 5월 · 287건' },
  designers:    { title:'디자이너',  sub:'2명 근무 중 · 1명 휴무' },
  hours:        { title:'영업시간',  sub:'요일별 영업시간과 휴일을 관리합니다' },
  statistics:   { title:'통계 대시보드', sub:'최근 30일 비즈니스 인사이트' },
};

// ---------- New reservation modal ----------
function NewResModal({ onClose }) {
  const [hairIdx, setHairIdx] = React.useState(1);
  const [svc, setSvc] = React.useState('커트');
  const [designer, setDesigner] = React.useState('수진');
  return (
    <div style={{ position:'absolute', inset:0, background:'rgba(22,34,28,0.42)', zIndex:200, display:'flex', alignItems:'center', justifyContent:'center', backdropFilter:'blur(2px)' }} onClick={onClose}>
      <div onClick={e=>e.stopPropagation()} style={{ width:560, maxHeight:'88%', overflowY:'auto', background:AP.panel, borderRadius:20, boxShadow:'0 30px 80px -20px rgba(22,34,28,0.5)' }}>
        {/* header */}
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'22px 26px', borderBottom:`1px solid ${AP.line}` }}>
          <div style={{ fontSize:20, fontWeight:800, color:AP.ink, letterSpacing:'-0.02em' }}>새 예약</div>
          <button onClick={onClose} style={{ width:34, height:34, borderRadius:9, border:`1px solid ${AP.line}`, background:AP.panel, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', color:AP.sub }}><Icon name="x" size={18}/></button>
        </div>
        <div style={{ padding:'22px 26px' }}>
          {/* customer */}
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:9 }}>
            <label style={{ fontSize:12.5, fontWeight:700, color:AP.sub }}>고객</label>
            <button style={{ background:AP.mintBg, color:AP.mintInk, border:'none', borderRadius:8, padding:'5px 11px', fontSize:11.5, fontWeight:700, cursor:'pointer' }}>+ 기존 고객 검색</button>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, marginBottom:18 }}>
            <input placeholder="고객 이름" style={inp(AP)}/>
            <input placeholder="010-0000-0000" style={inp(AP)}/>
          </div>

          {/* hair color */}
          <div style={{ display:'flex', alignItems:'center', gap:7, marginBottom:9 }}>
            <span style={{ width:14, height:14, borderRadius:7, background:`conic-gradient(${window.HAIR_PALETTE.map(h=>h.hex).join(',')})` }}></span>
            <label style={{ fontSize:12.5, fontWeight:700, color:AP.sub }}>머리 색상</label>
            <span style={{ fontSize:11.5, color:AP.faint, fontWeight:600 }}>· {window.HAIR_PALETTE[hairIdx].name}</span>
          </div>
          <div style={{ display:'flex', gap:10, marginBottom:18 }}>
            {window.HAIR_PALETTE.map((h,i) => {
              const sel = i===hairIdx;
              return <button key={h.name} title={h.name} onClick={()=>setHairIdx(i)} style={{
                width:38, height:38, borderRadius:'50%', cursor:'pointer', padding:0,
                background:`radial-gradient(circle at 35% 30%, color-mix(in oklab, ${h.hex} 78%, white), ${h.hex} 48%, color-mix(in oklab, ${h.hex} 72%, black))`,
                border: sel?`2.5px solid ${AP.ink}`:`2px solid #fff`,
                boxShadow: sel?`0 0 0 2px ${AP.mint}, inset 0 -2px 3px rgba(0,0,0,0.2)`:`0 0 0 1px ${AP.line}, inset 0 -2px 3px rgba(0,0,0,0.18)`,
              }}></button>;
            })}
          </div>

          {/* date / time / designer */}
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:10, marginBottom:18 }}>
            <Field label="날짜" AP={AP}><span style={{ fontSize:14, fontWeight:700, color:AP.ink }}>2026. 5. 12</span></Field>
            <Field label="시간" AP={AP}><span style={{ fontSize:14, fontWeight:700, color:AP.ink }}>14:30</span></Field>
            <Field label="디자이너" AP={AP}>
              <select value={designer} onChange={e=>setDesigner(e.target.value)} style={{ border:'none', outline:'none', background:'transparent', fontSize:14, fontWeight:700, color:AP.ink, cursor:'pointer', width:'100%' }}>
                {window.DESIGNERS.filter(d=>d.active).map(d => <option key={d.id}>{d.name}</option>)}
              </select>
            </Field>
          </div>

          {/* service */}
          <label style={{ fontSize:12.5, fontWeight:700, color:AP.sub, display:'block', marginBottom:9 }}>서비스</label>
          <div style={{ display:'flex', flexWrap:'wrap', gap:7, marginBottom:18 }}>
            {window.SERVICES.map(s => {
              const on = s===svc;
              return <button key={s} onClick={()=>setSvc(s)} style={{ padding:'9px 15px', borderRadius:999, cursor:'pointer', fontSize:13, fontWeight:700, background: on?AP.ink:AP.panel, color: on?'#fff':AP.ink, border: on?'none':`1px solid ${AP.line}` }}>{s}</button>;
            })}
          </div>

          {/* note */}
          <label style={{ fontSize:12.5, fontWeight:700, color:AP.sub, display:'block', marginBottom:9 }}>메모</label>
          <textarea placeholder="특이사항이나 요청사항" style={{ ...inp(AP), height:72, resize:'none', paddingTop:12 }}/>
        </div>
        {/* footer */}
        <div style={{ display:'flex', gap:10, justifyContent:'flex-end', padding:'18px 26px', borderTop:`1px solid ${AP.line}`, background:AP.lineSoft, borderRadius:'0 0 20px 20px' }}>
          <button onClick={onClose} style={{ padding:'11px 22px', borderRadius:11, border:`1px solid ${AP.line}`, background:AP.panel, fontSize:14, fontWeight:700, color:AP.ink, cursor:'pointer' }}>취소</button>
          <button onClick={onClose} style={{ padding:'11px 28px', borderRadius:11, border:'none', background:AP.mint, color:'#fff', fontSize:14, fontWeight:700, cursor:'pointer', boxShadow:'0 6px 16px -6px rgba(46,158,107,0.6)' }}>예약 등록</button>
        </div>
      </div>
    </div>
  );
}
const inp = (P) => ({ height:44, padding:'0 14px', background:P.lineSoft, border:`1px solid ${P.line}`, borderRadius:11, fontSize:14, color:P.ink, outline:'none', width:'100%', fontFamily:'inherit' });
function Field({ label, children, AP }) {
  return (
    <div style={{ background:AP.lineSoft, border:`1px solid ${AP.line}`, borderRadius:11, padding:'9px 14px' }}>
      <div style={{ fontSize:11, color:AP.faint, fontWeight:600, marginBottom:3 }}>{label}</div>
      {children}
    </div>
  );
}

// ---------- Login ----------
function LoginScreen({ onLogin }) {
  return (
    <div style={{ position:'absolute', inset:0, display:'flex', fontFamily:'Pretendard, sans-serif' }}>
      {/* left brand panel */}
      <div style={{ width:'46%', background:`linear-gradient(160deg, ${AP.mintBg} 0%, #F4FBF7 60%, ${AP.peachBg} 130%)`, position:'relative', overflow:'hidden', display:'flex', flexDirection:'column', justifyContent:'space-between', padding:'48px 44px', color:AP.ink }}>
        <div style={{ display:'flex', alignItems:'center', gap:11 }}>
          <div style={{ width:38, height:38, borderRadius:11, background:AP.mint, display:'flex', alignItems:'center', justifyContent:'center' }}><Icon name="scissors" size={20} color="#fff" stroke={2}/></div>
          <span style={{ fontSize:17, fontWeight:800, letterSpacing:'-0.02em' }}>언니들의 미용실</span>
        </div>
        <div>
          <div style={{ fontSize:13, color:AP.mintInk, fontWeight:700, letterSpacing:'0.04em' }}>SALON MANAGER</div>
          <div style={{ fontSize:34, fontWeight:800, letterSpacing:'-0.03em', marginTop:10, lineHeight:1.25, color:AP.ink }}>예약부터 정산까지,<br/>하나의 화면에서.</div>
          <div style={{ fontSize:14, color:AP.sub, marginTop:14, lineHeight:1.6 }}>매일의 예약 현황, 디자이너 실적, 매출 통계를<br/>한눈에 관리하세요.</div>
        </div>
        {/* decorative hair swatches */}
        <div style={{ display:'flex', gap:10 }}>
          {window.HAIR_PALETTE.slice(0,6).map(h => <div key={h.name} style={{ width:30, height:30, borderRadius:15, background:`radial-gradient(circle at 35% 30%, color-mix(in oklab, ${h.hex} 78%, white), ${h.hex} 48%, color-mix(in oklab, ${h.hex} 72%, black))`, boxShadow:'inset 0 -2px 3px rgba(0,0,0,0.2), 0 0 0 2px rgba(255,255,255,0.7)' }}></div>)}
        </div>
        <div style={{ position:'absolute', top:-60, right:-60, width:200, height:200, borderRadius:100, background:'rgba(46,158,107,0.12)' }}></div>
        <div style={{ position:'absolute', bottom:80, right:-30, width:90, height:90, borderRadius:45, background:'rgba(255,143,102,0.12)' }}></div>
      </div>
      {/* right form */}
      <div style={{ flex:1, background:AP.panel, display:'flex', alignItems:'center', justifyContent:'center' }}>
        <div style={{ width:340 }}>
          <div style={{ fontSize:24, fontWeight:800, color:AP.ink, letterSpacing:'-0.02em' }}>관리자 로그인</div>
          <div style={{ fontSize:13.5, color:AP.sub, marginTop:6 }}>계정 정보를 입력해 주세요</div>
          <div style={{ marginTop:28, display:'flex', flexDirection:'column', gap:13 }}>
            <div>
              <label style={{ fontSize:12.5, fontWeight:700, color:AP.sub, display:'block', marginBottom:7 }}>아이디</label>
              <input defaultValue="sujin" style={inp(AP)}/>
            </div>
            <div>
              <label style={{ fontSize:12.5, fontWeight:700, color:AP.sub, display:'block', marginBottom:7 }}>비밀번호</label>
              <input type="password" defaultValue="123456" style={inp(AP)}/>
            </div>
          </div>
          <button onClick={onLogin} style={{ width:'100%', height:48, marginTop:22, background:AP.mint, color:'#fff', border:'none', borderRadius:12, fontSize:15, fontWeight:700, cursor:'pointer', boxShadow:'0 8px 20px -8px rgba(46,158,107,0.6)' }}>로그인</button>
          <div style={{ textAlign:'center', marginTop:16, fontSize:13, color:AP.sub }}>계정이 없으신가요? <span style={{ color:AP.mintInk, fontWeight:700, cursor:'pointer' }}>관리자 등록</span></div>
        </div>
      </div>
    </div>
  );
}

// ---------- Main app ----------
function SalonApp() {
  const [authed, setAuthed] = React.useState(true);
  const [page, setPage] = React.useState('reservations');
  const [modal, setModal] = React.useState(false);
  const meta = PAGE_META[page];

  if (!authed) {
    return (
      <div style={{ width:'100%', height:'100%', position:'relative', background:AP.panel }}>
        <LoginScreen onLogin={()=>setAuthed(true)}/>
      </div>
    );
  }

  return (
    <div style={{ width:'100%', height:'100%', display:'flex', background:AP.bg, fontFamily:'Pretendard, sans-serif', position:'relative', overflow:'hidden' }}>
      {/* Sidebar */}
      <div style={{ width:228, background:AP.sidebar, borderRight:`1px solid ${AP.line}`, display:'flex', flexDirection:'column', padding:'22px 16px', flexShrink:0 }}>
        <div style={{ display:'flex', alignItems:'center', gap:10, padding:'4px 8px 22px' }}>
          <div style={{ width:34, height:34, borderRadius:10, background:AP.mint, display:'flex', alignItems:'center', justifyContent:'center' }}><Icon name="scissors" size={18} color="#fff" stroke={2}/></div>
          <div>
            <div style={{ fontSize:14.5, fontWeight:800, color:AP.ink, letterSpacing:'-0.02em' }}>언니들의 미용실</div>
            <div style={{ fontSize:10.5, color:AP.sidebarSub, fontWeight:600 }}>Salon Manager</div>
          </div>
        </div>
        <div style={{ display:'flex', flexDirection:'column', gap:3 }}>
          {NAV.map(n => {
            const on = page === n.id;
            return (
              <button key={n.id} onClick={()=>setPage(n.id)} style={{
                display:'flex', alignItems:'center', gap:12, padding:'11px 13px', borderRadius:11, border:'none', cursor:'pointer', textAlign:'left',
                background: on ? AP.mintBg : 'transparent',
                color: on ? AP.mintInk : AP.sub, position:'relative',
              }}>
                {on && <span style={{ position:'absolute', left:-16, top:'50%', transform:'translateY(-50%)', width:3, height:20, background:AP.mint, borderRadius:2 }}></span>}
                <Icon name={n.icon} size={19} stroke={on?2:1.7} color={on?AP.mint:AP.faint}/>
                <span style={{ fontSize:14, fontWeight:700 }}>{n.label}</span>
              </button>
            );
          })}
        </div>
        <div style={{ flex:1 }}></div>
        {/* user */}
        <div style={{ display:'flex', alignItems:'center', gap:11, padding:'12px 10px', borderRadius:13, background:AP.lineSoft, border:`1px solid ${AP.line}` }}>
          <HairAvatar hair={window.HAIR_PALETTE[7]} size={36}/>
          <div style={{ flex:1, minWidth:0 }}>
            <div style={{ fontSize:13, fontWeight:700, color:AP.ink }}>수진 원장</div>
            <div style={{ fontSize:11, color:AP.sub }}>관리자</div>
          </div>
          <button onClick={()=>setAuthed(false)} title="로그아웃" style={{ background:'transparent', border:'none', cursor:'pointer', color:AP.faint, display:'flex' }}><Icon name="arrowRight" size={17}/></button>
        </div>
      </div>

      {/* Main */}
      <div style={{ flex:1, display:'flex', flexDirection:'column', minWidth:0 }}>
        {/* Topbar */}
        <div style={{ height:74, background:AP.panel, borderBottom:`1px solid ${AP.line}`, display:'flex', alignItems:'center', justifyContent:'space-between', padding:'0 30px', flexShrink:0 }}>
          <div>
            <div style={{ fontSize:20, fontWeight:800, color:AP.ink, letterSpacing:'-0.02em' }}>{meta.title}</div>
            <div style={{ fontSize:12.5, color:AP.sub, marginTop:2 }}>{meta.sub}</div>
          </div>
          <div style={{ display:'flex', alignItems:'center', gap:12 }}>
            <button style={{ width:42, height:42, borderRadius:11, border:`1px solid ${AP.line}`, background:AP.panel, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', color:AP.sub, position:'relative' }}>
              <Icon name="bell" size={19}/>
              <span style={{ position:'absolute', top:10, right:11, width:7, height:7, background:AP.rose, borderRadius:4, border:'1.5px solid #fff' }}></span>
            </button>
            <div style={{ fontSize:13, color:AP.sub, fontWeight:600 }}>2026. 5. 12 (화)</div>
          </div>
        </div>
        {/* Scroll body */}
        <div style={{ flex:1, overflowY:'auto', padding:'26px 30px' }}>
          {page === 'reservations' && <ReservationsView onNew={()=>setModal(true)}/>}
          {page === 'calendar' && <CalendarView/>}
          {page === 'designers' && <DesignersView/>}
          {page === 'hours' && <HoursView/>}
          {page === 'statistics' && <StatisticsView/>}
        </div>
      </div>

      {modal && <NewResModal onClose={()=>setModal(false)}/>}
    </div>
  );
}

window.SalonApp = SalonApp;
