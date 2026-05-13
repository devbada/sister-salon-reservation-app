import { useMemo } from 'react';

interface DateStripProps {
  /** 'YYYY-MM-DD' */
  selectedDate: string;
  onSelectDate: (date: string) => void;
  /** 선택된 날짜 기준 앞뒤로 표시할 일 수 (기본 3 → 7일 윈도우) */
  spread?: number;
}

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];

function toIso(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

/**
 * Playful Mint+Peach 의 가로 스크롤 날짜 스트립.
 *
 * 선택된 날짜 기준 ±spread 일을 가로로 나열한다.
 * - 비활성 셀: 흰 배경 + ink 텍스트
 * - 활성 셀: ink 배경 + 흰 텍스트 + 하단 mint 인디케이터 도트
 */
export function DateStrip({ selectedDate, onSelectDate, spread = 3 }: DateStripProps) {
  const days = useMemo(() => {
    const base = new Date(selectedDate + 'T00:00:00');
    const list: Array<{ iso: string; day: string; wd: string; active: boolean }> = [];
    for (let offset = -spread; offset <= spread; offset += 1) {
      const d = new Date(base);
      d.setDate(d.getDate() + offset);
      const iso = toIso(d);
      list.push({
        iso,
        day: String(d.getDate()),
        wd: WEEKDAYS[d.getDay()],
        active: iso === selectedDate,
      });
    }
    return list;
  }, [selectedDate, spread]);

  return (
    <div
      style={{
        display: 'flex',
        gap: 8,
        overflowX: 'auto',
        paddingBottom: 4,
        // 모바일에서 스크롤바 숨김은 index.css가 처리
        WebkitOverflowScrolling: 'touch',
      }}
    >
      {days.map((d) => (
        <button
          key={d.iso}
          type="button"
          onClick={() => onSelectDate(d.iso)}
          style={{
            flexShrink: 0,
            minWidth: 46,
            padding: '10px 4px',
            background: d.active ? 'var(--color-ink)' : '#FFFFFF',
            color: d.active ? '#FFFFFF' : 'var(--color-ink)',
            border: d.active ? 'none' : '1px solid var(--color-line)',
            borderRadius: 18,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 4,
            cursor: 'pointer',
            boxShadow: d.active ? '0 6px 14px -4px rgba(31, 45, 39, 0.3)' : 'none',
            transition: 'all 0.15s ease',
          }}
        >
          <span style={{ fontSize: 10, opacity: 0.7, fontWeight: 700 }}>{d.wd}</span>
          <span style={{ fontSize: 17, fontWeight: 800, letterSpacing: '-0.02em' }}>{d.day}</span>
          {d.active ? (
            <span style={{ width: 5, height: 5, borderRadius: 3, background: 'var(--color-primary-400)' }} />
          ) : (
            <span style={{ width: 5, height: 5 }} />
          )}
        </button>
      ))}
    </div>
  );
}
