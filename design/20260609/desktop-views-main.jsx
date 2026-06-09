// Desktop views — 예약 테이블 / 캘린더
const { DPAL: P } = window;

// ============ 예약 테이블 ============
function ReservationsView({ onNew }) {
  const [statusFilter, setStatusFilter] = React.useState('all');
  const [designerFilter, setDesignerFilter] = React.useState('all');
  const [q, setQ] = React.useState('');

  const rows = window.RES.filter(r => {
    if (statusFilter !== 'all' && r.status !== statusFilter) return false;
    if (designerFilter !== 'all' && r.designer !== designerFilter) return false;
    if (q && !(r.name.includes(q) || r.phone.includes(q) || r.service.includes(q))) return false;
    return true;
  });

  const counts = { all: window.RES.length };
  Object.keys(window.STATUS).forEach(k => counts[k] = window.RES.filter(r => r.status === k).length);

  return (
    <div>
      {/* Filter toolbar */}
      <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:18, flexWrap:'wrap' }}>
        {/* search */}
        <div style={{ display:'flex', alignItems:'center', gap:9, background:P.panel, border:`1px solid ${P.line}`, borderRadius:11, padding:'9px 13px', width:280 }}>
          <Icon name="search" size={17} color={P.faint}/>
          <input value={q} onChange={e=>setQ(e.target.value)} placeholder="고객명 · 전화번호 · 서비스 검색" style={{ flex:1, border:'none', outline:'none', fontSize:13.5, background:'transparent', color:P.ink }}/>
        </div>
        {/* designer select */}
        <div style={{ display:'flex', gap:6, background:P.lineSoft, padding:4, borderRadius:11 }}>
          {[{k:'all',label:'전체'}, ...window.DESIGNERS.map(d=>({k:d.name,label:d.name}))].map(d => {
            const on = designerFilter === d.k;
            return (
              <button key={d.k} onClick={()=>setDesignerFilter(d.k)} style={{
                padding:'7px 14px', borderRadius:8, border:'none', cursor:'pointer',
                background: on ? P.panel : 'transparent', color: on ? P.ink : P.sub,
                fontSize:13, fontWeight:700, boxShadow: on ? '0 1px 3px rgba(0,0,0,0.08)' : 'none',
              }}>{d.label}</button>
            );
          })}
        </div>
        <div style={{ flex:1 }}></div>
        <button onClick={onNew} style={{
          display:'flex', alignItems:'center', gap:8, background:P.mint, color:'#fff', border:'none',
          borderRadius:11, padding:'11px 18px', fontSize:14, fontWeight:700, cursor:'pointer',
          boxShadow:'0 6px 16px -6px rgba(46,158,107,0.6)',
        }}>
          <Icon name="plus" size={18} stroke={2.4} color="#fff"/>새 예약
        </button>
      </div>

      {/* Status filter chips */}
      <div style={{ display:'flex', gap:8, marginBottom:16 }}>
        {[{k:'all',label:'전체'}, ...Object.keys(window.STATUS).map(k=>({k,label:window.STATUS[k].label}))].map(s => {
          const on = statusFilter === s.k;
          const sc = window.STATUS[s.k];
          return (
            <button key={s.k} onClick={()=>setStatusFilter(s.k)} style={{
              display:'flex', alignItems:'center', gap:7, padding:'7px 13px', borderRadius:999, cursor:'pointer',
              background: on ? P.ink : P.panel, color: on ? '#fff' : P.sub,
              border: on ? 'none' : `1px solid ${P.line}`, fontSize:13, fontWeight:700,
            }}>
              {sc && <span style={{ width:7, height:7, borderRadius:4, background:sc.dot }}></span>}
              {s.label}
              <span style={{ opacity:0.55, fontSize:12 }}>{counts[s.k]}</span>
            </button>
          );
        })}
      </div>

      {/* Table */}
      <div style={{ background:P.panel, border:`1px solid ${P.line}`, borderRadius:16, overflow:'hidden' }}>
        {/* header row */}
        <div style={{ display:'grid', gridTemplateColumns:'104px 1.6fr 1fr 110px 130px 120px 40px', gap:0, padding:'13px 22px', borderBottom:`1px solid ${P.line}`, background:P.lineSoft }}>
          {['시간','고객','서비스','디자이너','상태','금액',''].map((h,i) => (
            <div key={i} style={{ fontSize:11.5, fontWeight:700, color:P.faint, letterSpacing:'0.04em', textTransform:'uppercase', textAlign: i===5?'right':'left' }}>{h}</div>
          ))}
        </div>
        {rows.map((r, idx) => (
          <div key={r.id} style={{
            display:'grid', gridTemplateColumns:'104px 1.6fr 1fr 110px 130px 120px 40px', gap:0,
            padding:'14px 22px', alignItems:'center',
            borderBottom: idx === rows.length-1 ? 'none' : `1px solid ${P.lineSoft}`,
            opacity: (r.status==='cancelled'||r.status==='noshow') ? 0.62 : 1,
          }}>
            <div>
              <div style={{ fontSize:15, fontWeight:800, color:P.ink, letterSpacing:'-0.02em', fontVariantNumeric:'tabular-nums' }}>{r.time}</div>
              <div style={{ fontSize:11, color:P.faint, marginTop:1, fontVariantNumeric:'tabular-nums' }}>~{r.end}</div>
            </div>
            <div style={{ display:'flex', alignItems:'center', gap:11, minWidth:0 }}>
              <HairAvatar hair={r.hair} size={38}/>
              <div style={{ minWidth:0 }}>
                <div style={{ fontSize:14.5, fontWeight:700, color:P.ink, letterSpacing:'-0.01em' }}>{r.name}</div>
                <div style={{ fontSize:12, color:P.sub, marginTop:1, fontVariantNumeric:'tabular-nums' }}>{r.phone}</div>
              </div>
            </div>
            <div>
              <div style={{ fontSize:13.5, fontWeight:600, color:P.ink }}>{r.service}</div>
              <div style={{ marginTop:5 }}><HairBadge hair={r.hair}/></div>
            </div>
            <div style={{ fontSize:13.5, fontWeight:600, color:P.sub }}>{r.designer}</div>
            <div><StatusChip status={r.status}/></div>
            <div style={{ textAlign:'right', fontSize:14, fontWeight:700, color: r.price? P.ink : P.faint, fontVariantNumeric:'tabular-nums' }}>
              {r.price ? r.price.toLocaleString()+'원' : '—'}
            </div>
            <div style={{ display:'flex', justifyContent:'flex-end' }}>
              <button style={{ width:30, height:30, borderRadius:8, border:'none', background:'transparent', cursor:'pointer', color:P.faint, display:'flex', alignItems:'center', justifyContent:'center' }}>
                <Icon name="moreHorizontal" size={18}/>
              </button>
            </div>
          </div>
        ))}
        {rows.length === 0 && (
          <div style={{ padding:'48px 0', textAlign:'center', color:P.faint, fontSize:14 }}>조건에 맞는 예약이 없습니다</div>
        )}
      </div>
    </div>
  );
}

// ============ 캘린더 ============
function CalendarView() {
  // density map for May 2026 (1-indexed days)
  const density = { 4:6, 5:12, 6:8, 7:14, 8:22, 9:31, 11:9, 12:8, 13:18, 14:11, 15:26, 16:30, 18:7, 19:15, 20:13, 21:24, 22:33, 25:10, 26:16, 27:19, 28:28 };
  const holidays = { 5:'어린이날', 24:'' };
  const startDow = 4; // May 1 2026 is Friday (0=Sun)... using 5; adjust: May 1 2026 = Friday -> index 5
  const daysInMonth = 31;
  const today = 12;
  const cells = [];
  for (let i=0;i<startDow;i++) cells.push(null);
  for (let d=1; d<=daysInMonth; d++) cells.push(d);

  const dot = (n) => n>=28?P.rose : n>=18?P.peach : n>=8?P.mint : P.mintSoft;

  return (
    <div style={{ display:'grid', gridTemplateColumns:'1fr 300px', gap:18, alignItems:'start' }}>
      {/* Calendar grid */}
      <div style={{ background:P.panel, border:`1px solid ${P.line}`, borderRadius:18, padding:'20px 22px' }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:18 }}>
          <div style={{ display:'flex', alignItems:'baseline', gap:8 }}>
            <span style={{ fontSize:22, fontWeight:800, color:P.ink, letterSpacing:'-0.02em' }}>2026년 5월</span>
            <span style={{ fontSize:13, color:P.sub, fontWeight:600 }}>예약 287건</span>
          </div>
          <div style={{ display:'flex', gap:6 }}>
            <button style={{ width:34, height:34, borderRadius:9, border:`1px solid ${P.line}`, background:P.panel, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', color:P.sub }}><Icon name="chevronLeft" size={18}/></button>
            <button style={{ padding:'0 14px', height:34, borderRadius:9, border:`1px solid ${P.line}`, background:P.panel, cursor:'pointer', fontSize:13, fontWeight:700, color:P.ink }}>오늘</button>
            <button style={{ width:34, height:34, borderRadius:9, border:`1px solid ${P.line}`, background:P.panel, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', color:P.sub }}><Icon name="chevronRight" size={18}/></button>
          </div>
        </div>
        {/* DOW */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(7,1fr)', gap:8, marginBottom:8 }}>
          {['일','월','화','수','목','금','토'].map((w,i) => (
            <div key={w} style={{ textAlign:'center', fontSize:11.5, fontWeight:700, color: i===0?P.roseInk : i===6?P.lilacInk : P.faint, padding:'4px 0' }}>{w}</div>
          ))}
        </div>
        {/* Cells */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(7,1fr)', gap:8 }}>
          {cells.map((d, i) => {
            if (d === null) return <div key={i}></div>;
            const dow = i % 7;
            const n = density[d] || 0;
            const isToday = d === today;
            return (
              <div key={i} style={{
                minHeight:74, borderRadius:12, padding:'7px 9px', cursor:'pointer',
                background: isToday ? P.mintBg : n ? P.panel : 'transparent',
                border: isToday ? `1.5px solid ${P.mint}` : `1px solid ${n? P.line : 'transparent'}`,
                display:'flex', flexDirection:'column', gap:5,
              }}>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                  <span style={{ fontSize:13, fontWeight: isToday?800:600, color: isToday?P.mintInk : dow===0?P.roseInk : dow===6?P.lilacInk : P.ink, fontVariantNumeric:'tabular-nums' }}>{d}</span>
                  {holidays[d] && <span style={{ width:5, height:5, borderRadius:3, background:P.rose }}></span>}
                </div>
                {n>0 && (
                  <div style={{ marginTop:'auto' }}>
                    <div style={{ display:'flex', alignItems:'center', gap:5 }}>
                      <span style={{ width:7, height:7, borderRadius:4, background:dot(n) }}></span>
                      <span style={{ fontSize:12, fontWeight:700, color:P.sub, fontVariantNumeric:'tabular-nums' }}>{n}</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Side: today's detail */}
      <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
        <div style={{ background:P.panel, border:`1px solid ${P.line}`, borderRadius:18, padding:'18px 20px' }}>
          <div style={{ fontSize:12, color:P.sub, fontWeight:600 }}>5월 12일 화요일</div>
          <div style={{ fontSize:30, fontWeight:800, color:P.ink, letterSpacing:'-0.03em', marginTop:2 }}>오늘 8건</div>
          <div style={{ display:'flex', gap:7, marginTop:14, flexWrap:'wrap' }}>
            {Object.keys(window.STATUS).map(k => {
              const n = window.RES.filter(r=>r.status===k).length;
              const s = window.STATUS[k];
              return (
                <div key={k} style={{ display:'flex', alignItems:'center', gap:5, fontSize:12, fontWeight:700, color:s.ink, background:s.bg, padding:'4px 9px', borderRadius:999 }}>
                  <span style={{ width:6, height:6, borderRadius:3, background:s.dot }}></span>{s.label} {n}
                </div>
              );
            })}
          </div>
        </div>
        <div style={{ background:P.panel, border:`1px solid ${P.line}`, borderRadius:18, padding:'8px 8px' }}>
          {window.RES.slice(0,5).map((r,i) => (
            <div key={r.id} style={{ display:'flex', alignItems:'center', gap:11, padding:'11px 12px', borderBottom: i===4?'none':`1px solid ${P.lineSoft}` }}>
              <span style={{ fontSize:13, fontWeight:800, color:P.ink, width:46, fontVariantNumeric:'tabular-nums' }}>{r.time}</span>
              <HairAvatar hair={r.hair} size={30}/>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ fontSize:13, fontWeight:700, color:P.ink }}>{r.name}</div>
                <div style={{ fontSize:11, color:P.sub }}>{r.service}</div>
              </div>
              <span style={{ width:8, height:8, borderRadius:4, background:window.STATUS[r.status].dot }}></span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { ReservationsView, CalendarView });
