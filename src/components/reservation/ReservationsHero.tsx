import { useMemo } from 'react';
import { Plus } from 'lucide-react';
import type { Reservation } from '../../types';

interface ReservationsHeroProps {
  reservations: Reservation[];
  onCreateNew: () => void;
  /** 선택된 날짜 (YYYY-MM-DD) — 표시는 hero card 외부 헤더에서 한다 */
  selectedDate?: string;
}

/**
 * Playful Mint+Peach 디자인의 Hero Stat Card.
 *
 * 좌측: "오늘 예약" 라벨 + 큰 숫자 + 확정/대기/완료 카운트
 * 우측: 검정 ink 원형 [+] 버튼 (mint 아이콘)
 * 우상단: 흰색 반투명 장식 원 2개
 *
 * 데이터는 props로 받은 reservations 배열에서 직접 집계한다.
 * (date 필터는 호출자에서 이미 적용되어 있다고 가정)
 */
export function ReservationsHero({ reservations, onCreateNew }: ReservationsHeroProps) {
  const counts = useMemo(() => {
    const c = { total: reservations.length, confirmed: 0, pending: 0, completed: 0 };
    reservations.forEach((r) => {
      if (r.status === 'confirmed') c.confirmed += 1;
      else if (r.status === 'pending') c.pending += 1;
      else if (r.status === 'completed') c.completed += 1;
    });
    return c;
  }, [reservations]);

  return (
    <div
      style={{
        position: 'relative',
        overflow: 'hidden',
        borderRadius: 24,
        padding: 18,
        background: 'linear-gradient(135deg, #86D4B0 0%, #B5E5C9 100%)',
        color: 'var(--color-ink)',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', position: 'relative', zIndex: 1 }}>
        <div>
          <div style={{ fontSize: 12, fontWeight: 700, opacity: 0.7 }}>오늘 예약</div>
          <div style={{ fontSize: 44, fontWeight: 800, letterSpacing: '-0.04em', marginTop: 4, lineHeight: 1 }}>
            {counts.total}
            <span style={{ fontSize: 18, marginLeft: 4 }}>건</span>
          </div>
          <div style={{ display: 'flex', gap: 14, marginTop: 14 }}>
            <Stat label="확정" value={counts.confirmed} />
            <Divider />
            <Stat label="대기" value={counts.pending} />
            <Divider />
            <Stat label="완료" value={counts.completed} />
          </div>
        </div>
        <button
          type="button"
          onClick={onCreateNew}
          aria-label="새 예약 만들기"
          style={{
            width: 52,
            height: 52,
            borderRadius: 26,
            background: 'var(--color-ink)',
            border: 'none',
            color: 'var(--color-primary-400)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '0 6px 14px -6px rgba(31, 45, 39, 0.35)',
            flexShrink: 0,
          }}
        >
          <Plus className="w-5 h-5" strokeWidth={2.4} />
        </button>
      </div>

      {/* 우상단 장식 원 */}
      <div
        aria-hidden
        style={{
          position: 'absolute',
          top: -30,
          right: -30,
          width: 100,
          height: 100,
          borderRadius: 50,
          background: 'rgba(255, 255, 255, 0.25)',
        }}
      />
      <div
        aria-hidden
        style={{
          position: 'absolute',
          top: 20,
          right: -10,
          width: 40,
          height: 40,
          borderRadius: 20,
          background: 'rgba(255, 255, 255, 0.2)',
        }}
      />
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div style={{ fontSize: 11, opacity: 0.7, fontWeight: 600 }}>{label}</div>
      <div style={{ fontSize: 18, fontWeight: 800 }}>{value}</div>
    </div>
  );
}

function Divider() {
  return <div style={{ width: 1, background: 'rgba(31, 45, 39, 0.15)' }} />;
}
