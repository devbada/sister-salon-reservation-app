import { useMemo } from 'react';
import type { Reservation, ReservationStatus } from '../../types';
import { TimelineEntry } from './TimelineEntry';

interface ReservationTimelineProps {
  reservations: Reservation[];
  getDesignerName: (id?: string) => string;
  /** 현재 로딩 중인 예약 ID (없으면 null) */
  loadingId: string | null;
  /** 현재 ⋮ 메뉴가 열려있는 예약 ID (없으면 null) */
  openMenuId: string | null;
  onSetOpenMenu: (id: string | null) => void;
  /** 상태별로 다음 가능한 상태들 */
  getNextStatuses: (status: ReservationStatus) => ReservationStatus[];
  onEdit: (r: Reservation) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: ReservationStatus) => void;
}

/**
 * Playful Mint+Peach 모바일 예약 타임라인.
 *
 * 시간 오름차순으로 정렬한 뒤 좌측 시간 컬럼 + 도트 + 연결선 + 우측 카드 형태로 나열한다.
 * 데스크탑 테이블 뷰는 ReservationTable에서 별도로 렌더하므로, 본 컴포넌트는
 * `<div className="lg:hidden">` 안에서 호출되어 모바일/태블릿 전용으로만 사용된다.
 */
export function ReservationTimeline({
  reservations,
  getDesignerName,
  loadingId,
  openMenuId,
  onSetOpenMenu,
  getNextStatuses,
  onEdit,
  onDelete,
  onStatusChange,
}: ReservationTimelineProps) {
  // 시간 오름차순 정렬 — 원본 배열은 건드리지 않는다.
  const sorted = useMemo(
    () => [...reservations].sort((a, b) => a.time.localeCompare(b.time)),
    [reservations]
  );

  if (sorted.length === 0) {
    return (
      <div className="empty-state">
        <p className="text-caption">예약이 없습니다.</p>
      </div>
    );
  }

  return (
    <div style={{ padding: '4px 4px 0' }}>
      {sorted.map((r, idx) => (
        <TimelineEntry
          key={r.id}
          reservation={r}
          designerName={getDesignerName(r.designerId)}
          isLast={idx === sorted.length - 1}
          loading={loadingId === r.id}
          menuOpen={openMenuId === r.id}
          nextStatuses={getNextStatuses(r.status)}
          onToggleMenu={() => onSetOpenMenu(openMenuId === r.id ? null : r.id)}
          onCloseMenu={() => onSetOpenMenu(null)}
          onEdit={() => onEdit(r)}
          onDelete={() => onDelete(r.id)}
          onStatusChange={(s) => onStatusChange(r.id, s)}
        />
      ))}
    </div>
  );
}
