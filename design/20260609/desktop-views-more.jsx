// Desktop views — 통계 / 디자이너 / 영업시간
const { DPAL: SP } = window;

// ============ 통계 대시보드 ============
function StatisticsView() {
  const kpis = [
    { label: '총 예약',     value: '287', delta: '+12%', up: true,  icon: 'calendar', bg: SP.mintBg,  ink: SP.mintInk,  dot: SP.mint },
    { label: '일평균',      value: '9.6', delta: '+0.8', up: true,  icon: 'clock',    bg: SP.peachBg, ink: SP.peachInk, dot: SP.peach },
    { label: '예상 매출',   value: '₩6.4M', delta: '+18%', up: true, icon: 'sparkle',  bg: SP.lilacBg, ink: SP.lilacInk, dot: SP.lilac },
    { label: '노쇼율',      value: '4.2%', delta: '-1.1%', up: false, icon: 'user',    bg: SP.roseBg,  ink: SP.roseInk,  dot: SP.rose },
  ];
  const periods = ['7일','30일','90일'];
  const [period, setPeriod] = React.useState('30일');

  return (
    <div>
      {/* Period toggle */}
      <div style={{ display:'flex', justifyContent:'flex-end', marginBottom:16 }}>
        <div style={{ display:'flex', gap:4, background:SP.lineSoft, padding:4, borderRadius:10 }}>
          {periods.map(p => {
            const on = period === p;
            return <button key={p} onClick={()=>setPeriod(p)} style={{ padding:'7px 16px', borderRadius:7, border:'none', cursor:'pointer', background: on?SP.panel:'transparent', color: on?SP.ink:SP.sub, fontSize:13, fontWeight:700, boxShadow: on?'0 1px 3px rgba(0,0,0,0.08)':'none' }}>{p}</button>;
          })}
        </div>
      </div>

      {/* KPI cards */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:14, marginBottom:16 }}>
        {kpis.map(k => (
          <div key={k.label} style={{ background:SP.panel, border:`1px solid ${SP.line}`, borderRadius:16, padding:'18px 20px' }}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
              <div style={{ width:40, height:40, borderRadius:11, background:k.bg, color:k.ink, display:'flex', alignItems:'center', justifyContent:'center' }}>
                <Icon name={k.icon} size={20} stroke={1.9}/>
              </div>
              <span style={{ fontSize:12, fontWeight:800, color: k.up?SP.mintInk:SP.roseInk, background: k.up?SP.mintBg:SP.roseBg, padding:'3px 8px', borderRadius:999 }}>{k.delta}</span>
            </div>
            <div style={{ fontSize:30, fontWeight:800, color:SP.ink, letterSpacing:'-0.03em', marginTop:14 }}>{k.value}</div>
            <div style={{ fontSize:12.5, color:SP.sub, fontWeight:600, marginTop:2 }}>{k.label}</div>
          </div>
        ))}
      </div>

      {/* Charts row 1 */}
      <div style={{ display:'grid', gridTemplateColumns:'1.5fr 1fr', gap:14, marginBottom:16 }}>
        <div style={{ background:SP.panel, border:`1px solid ${SP.line}`, borderRadius:16, padding:'20px 22px' }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:6 }}>
            <div style={{ fontSize:15, fontWeight:700, color:SP.ink }}>요일별 예약</div>
            <div style={{ fontSize:12, color:SP.sub, fontWeight:600 }}>토요일 최다 · 44건</div>
          </div>
          <BarChart data={window.STAT_WEEK} w={520} h={200} highlight={5}/>
        </div>
        <div style={{ background:SP.panel, border:`1px solid ${SP.line}`, borderRadius:16, padding:'20px 22px' }}>
          <div style={{ fontSize:15, fontWeight:700, color:SP.ink, marginBottom:10 }}>서비스 비중</div>
          <div style={{ display:'flex', alignItems:'center', gap:18 }}>
            <DonutChart data={window.STAT_SERVICE} size={150} thickness={24}/>
            <div style={{ flex:1, display:'flex', flexDirection:'column', gap:9 }}>
              {window.STAT_SERVICE.map(s => (
                <div key={s.label} style={{ display:'flex', alignItems:'center', gap:8 }}>
                  <span style={{ width:10, height:10, borderRadius:3, background:s.color }}></span>
                  <span style={{ fontSize:13, fontWeight:600, color:SP.ink, flex:1 }}>{s.label}</span>
                  <span style={{ fontSize:13, fontWeight:700, color:SP.sub, fontVariantNumeric:'tabular-nums' }}>{s.v}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Charts row 2 */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
        <div style={{ background:SP.panel, border:`1px solid ${SP.line}`, borderRadius:16, padding:'20px 22px' }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:6 }}>
            <div style={{ fontSize:15, fontWeight:700, color:SP.ink }}>시간대별 예약 밀도</div>
            <div style={{ fontSize:12, color:SP.sub, fontWeight:600 }}>10시 ~ 21시</div>
          </div>
          <LineChart values={window.STAT_HOURLY} w={500} h={180}/>
          <div style={{ display:'flex', justifyContent:'space-between', marginTop:4, fontSize:10.5, color:SP.faint, fontWeight:600 }}>
            {['10','11','12','13','14','15','16','17','18','19','20','21'].map(h => <span key={h}>{h}</span>)}
          </div>
        </div>
        <div style={{ background:SP.panel, border:`1px solid ${SP.line}`, borderRadius:16, padding:'20px 22px' }}>
          <div style={{ fontSize:15, fontWeight:700, color:SP.ink, marginBottom:14 }}>디자이너 실적</div>
          <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
            {[{n:'수진', v:142, pct:100, c:SP.mint}, {n:'하영', v:103, pct:73, c:SP.peach}, {n:'민재', v:42, pct:30, c:SP.lilac}].map(d => (
              <div key={d.n}>
                <div style={{ display:'flex', justifyContent:'space-between', marginBottom:6 }}>
                  <span style={{ fontSize:13.5, fontWeight:700, color:SP.ink }}>{d.n}</span>
                  <span style={{ fontSize:13, fontWeight:700, color:SP.sub, fontVariantNumeric:'tabular-nums' }}>{d.v}건</span>
                </div>
                <div style={{ height:10, background:SP.lineSoft, borderRadius:5, overflow:'hidden' }}>
                  <div style={{ width:`${d.pct}%`, height:'100%', background:d.c, borderRadius:5 }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============ 디자이너 ============
function DesignersView() {
  return (
    <div>
      <div style={{ display:'flex', justifyContent:'flex-end', marginBottom:16 }}>
        <button style={{ display:'flex', alignItems:'center', gap:8, background:SP.mint, color:'#fff', border:'none', borderRadius:11, padding:'11px 18px', fontSize:14, fontWeight:700, cursor:'pointer', boxShadow:'0 6px 16px -6px rgba(46,158,107,0.6)' }}>
          <Icon name="plus" size={18} stroke={2.4} color="#fff"/>디자이너 추가
        </button>
      </div>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:16 }}>
        {window.DESIGNERS.map(d => (
          <div key={d.id} style={{ background:SP.panel, border:`1px solid ${SP.line}`, borderRadius:18, padding:22, opacity: d.active?1:0.62, position:'relative' }}>
            {!d.active && <div style={{ position:'absolute', top:16, right:16, fontSize:10.5, fontWeight:800, color:SP.grayInk, background:SP.grayBg, padding:'4px 9px', borderRadius:999 }}>휴무</div>}
            <div style={{ display:'flex', alignItems:'center', gap:14 }}>
              <HairAvatar hair={d.color} size={58}/>
              <div>
                <div style={{ display:'flex', alignItems:'center', gap:7 }}>
                  <span style={{ fontSize:19, fontWeight:800, color:SP.ink, letterSpacing:'-0.02em' }}>{d.name}</span>
                  <span style={{ fontSize:10.5, fontWeight:700, color:SP.lilacInk, background:SP.lilacBg, padding:'2px 8px', borderRadius:999 }}>{d.role}</span>
                </div>
                <div style={{ display:'flex', gap:5, marginTop:8, flexWrap:'wrap' }}>
                  {d.specialty.map(s => <span key={s} style={{ fontSize:11, fontWeight:700, color:SP.sub, background:SP.lineSoft, border:`1px solid ${SP.line}`, padding:'4px 9px', borderRadius:999 }}>{s}</span>)}
                </div>
              </div>
            </div>
            <div style={{ display:'flex', gap:10, marginTop:18 }}>
              <div style={{ flex:1, background:SP.mintBg, borderRadius:13, padding:'12px 14px' }}>
                <div style={{ fontSize:10.5, color:SP.mintInk, fontWeight:700, opacity:0.8 }}>오늘 예약</div>
                <div style={{ fontSize:22, fontWeight:800, color:SP.mintInk, marginTop:2 }}>{d.active? (d.id===1?5:3) : 0}<span style={{ fontSize:11, marginLeft:3, opacity:0.7 }}>건</span></div>
              </div>
              <div style={{ flex:1, background:SP.peachBg, borderRadius:13, padding:'12px 14px' }}>
                <div style={{ fontSize:10.5, color:SP.peachInk, fontWeight:700, opacity:0.8 }}>이번 주</div>
                <div style={{ fontSize:22, fontWeight:800, color:SP.peachInk, marginTop:2 }}>{d.id===1?28:d.id===2?18:6}<span style={{ fontSize:11, marginLeft:3, opacity:0.7 }}>건</span></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============ 영업시간 ============
function HoursView() {
  const days = [
    { d:'월요일', open:'10:00', close:'20:00', lunch:'13:00–14:00', on:true },
    { d:'화요일', open:'10:00', close:'20:00', lunch:'13:00–14:00', on:true },
    { d:'수요일', open:'10:00', close:'20:00', lunch:'13:00–14:00', on:true },
    { d:'목요일', open:'10:00', close:'21:00', lunch:'13:00–14:00', on:true },
    { d:'금요일', open:'10:00', close:'21:00', lunch:'13:00–14:00', on:true },
    { d:'토요일', open:'09:00', close:'18:00', lunch:'없음', on:true },
    { d:'일요일', open:'—', close:'—', lunch:'—', on:false },
  ];
  const holidays = [
    { date:'5월 5일', name:'어린이날', type:'공휴일' },
    { date:'5월 24일', name:'개인 휴무', type:'휴가' },
    { date:'6월 6일', name:'현충일', type:'공휴일' },
  ];
  return (
    <div style={{ display:'grid', gridTemplateColumns:'1fr 320px', gap:18, alignItems:'start' }}>
      <div style={{ background:SP.panel, border:`1px solid ${SP.line}`, borderRadius:18, overflow:'hidden' }}>
        <div style={{ padding:'16px 22px', borderBottom:`1px solid ${SP.line}`, display:'flex', justifyContent:'space-between', alignItems:'center' }}>
          <div style={{ fontSize:15, fontWeight:700, color:SP.ink }}>요일별 영업시간</div>
          <Icon name="clock" size={18} color={SP.faint}/>
        </div>
        {days.map((d,i) => (
          <div key={d.d} style={{ display:'grid', gridTemplateColumns:'90px 1fr 1fr 56px', gap:14, alignItems:'center', padding:'15px 22px', borderBottom: i===days.length-1?'none':`1px solid ${SP.lineSoft}`, opacity: d.on?1:0.5 }}>
            <div style={{ fontSize:14, fontWeight:700, color:SP.ink }}>{d.d}</div>
            <div>
              <div style={{ fontSize:11, color:SP.faint, fontWeight:600 }}>영업</div>
              <div style={{ fontSize:14, fontWeight:700, color:SP.ink, fontVariantNumeric:'tabular-nums', marginTop:2 }}>{d.on?`${d.open} – ${d.close}`:'휴무'}</div>
            </div>
            <div>
              <div style={{ fontSize:11, color:SP.faint, fontWeight:600 }}>휴게</div>
              <div style={{ fontSize:14, fontWeight:600, color:SP.sub, fontVariantNumeric:'tabular-nums', marginTop:2 }}>{d.lunch}</div>
            </div>
            <div style={{ display:'flex', justifyContent:'flex-end' }}>
              <div style={{ width:42, height:25, borderRadius:13, padding:3, background: d.on?SP.mint:SP.gray, cursor:'pointer' }}>
                <div style={{ width:19, height:19, borderRadius:10, background:'#fff', transform: d.on?'translateX(17px)':'translateX(0)', transition:'transform 0.2s', boxShadow:'0 1px 3px rgba(0,0,0,0.2)' }}></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ background:SP.panel, border:`1px solid ${SP.line}`, borderRadius:18, overflow:'hidden' }}>
        <div style={{ padding:'16px 20px', borderBottom:`1px solid ${SP.line}`, display:'flex', justifyContent:'space-between', alignItems:'center' }}>
          <div style={{ fontSize:15, fontWeight:700, color:SP.ink }}>휴일 관리</div>
          <button style={{ width:30, height:30, borderRadius:8, border:`1px solid ${SP.line}`, background:SP.panel, cursor:'pointer', color:SP.sub, display:'flex', alignItems:'center', justifyContent:'center' }}><Icon name="plus" size={16} stroke={2.2}/></button>
        </div>
        {holidays.map((h,i) => (
          <div key={i} style={{ display:'flex', alignItems:'center', gap:12, padding:'14px 20px', borderBottom: i===holidays.length-1?'none':`1px solid ${SP.lineSoft}` }}>
            <div style={{ width:38, height:38, borderRadius:11, background: h.type==='공휴일'?SP.roseBg:SP.goldBg, color: h.type==='공휴일'?SP.roseInk:SP.goldInk, display:'flex', alignItems:'center', justifyContent:'center' }}>
              <Icon name="calendar" size={17} stroke={1.9}/>
            </div>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:13.5, fontWeight:700, color:SP.ink }}>{h.name}</div>
              <div style={{ fontSize:12, color:SP.sub, marginTop:1 }}>{h.date}</div>
            </div>
            <span style={{ fontSize:10.5, fontWeight:700, color: h.type==='공휴일'?SP.roseInk:SP.goldInk, background: h.type==='공휴일'?SP.roseBg:SP.goldBg, padding:'3px 8px', borderRadius:999 }}>{h.type}</span>
          </div>
        ))}
        <div style={{ padding:'14px 20px', background:SP.lineSoft, display:'flex', alignItems:'center', gap:9 }}>
          <Icon name="sparkle" size={15} color={SP.mintInk}/>
          <span style={{ fontSize:12, color:SP.sub, fontWeight:600 }}>한국 공휴일 자동 동기화 켜짐</span>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { StatisticsView, DesignersView, HoursView });
