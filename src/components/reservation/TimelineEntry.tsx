import {
  CheckCircle2,
  CircleDot,
  Loader2,
  MoreVertical,
  Pencil,
  StickyNote,
  Trash2,
  UserX,
  XCircle,
} from 'lucide-react';
import type { Reservation, ReservationStatus } from '../../types';
import { HairAvatar } from '../common/HairAvatar';
import { HairColorChip } from '../common/HairColorChip';
import { estimateDuration } from '../../lib/serviceDurations';

interface TimelineEntryProps {
  reservation: Reservation;
  designerName: string;
  /** 마지막 항목이면 좌측 연결선을 그리지 않는다 */
  isLast: boolean;
  loading: boolean;
  menuOpen: boolean;
  /** 상태 전이가 가능한 다음 상태들 */
  nextStatuses: ReservationStatus[];
  onToggleMenu: () => void;
  onCloseMenu: () => void;
  onEdit: () => void;
  onDelete: () => void;
  onStatusChange: (status: ReservationStatus) => void;
}

/**
 * Playful Mint+Peach §5.4 — 좌측 시간 컬럼 + 상태 도트 + 연결선 + 우측 카드.
 *
 * 단일 항목 렌더만 담당하고, 상태/로딩/메뉴는 상위(ReservationTable)에서 props로 받는다.
 */
export function TimelineEntry({
  reservation: r,
  designerName,
  isLast,
  loading,
  menuOpen,
  nextStatuses,
  onToggleMenu,
  onCloseMenu,
  onEdit,
  onDelete,
  onStatusChange,
}: TimelineEntryProps) {
  const styleByStatus = STATUS_STYLE[r.status];
  const duration = estimateDuration(r.serviceType);

  return (
    <div style={{ display: 'flex', gap: 14 }}>
      {/* === 좌측 타임라인 컬럼 === */}
      <div
        style={{
          width: 50,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          flexShrink: 0,
        }}
      >
        <div
          style={{
            fontSize: 13,
            fontWeight: 700,
            color: 'var(--color-ink)',
            letterSpacing: '-0.02em',
          }}
        >
          {r.time}
        </div>
        <div
          style={{
            width: 14,
            height: 14,
            borderRadius: 7,
            background: styleByStatus.dot,
            marginTop: 6,
            border: '3px solid #fff',
            boxShadow: `0 0 0 1.5px ${styleByStatus.dot}`,
            flexShrink: 0,
          }}
        />
        {!isLast && (
          <div
            style={{
              flex: 1,
              width: 2,
              background: 'var(--color-line)',
              marginTop: 4,
              marginBottom: -4,
            }}
          />
        )}
      </div>

      {/* === 우측 카드 === */}
      <div style={{ flex: 1, minWidth: 0, paddingBottom: 14, position: 'relative' }}>
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: 22,
            padding: '14px 16px',
            border: '1px solid var(--color-line)',
          }}
        >
          {/* 헤더: 아바타 + 이름 + chip + 상태 chip + ⋮ */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <HairAvatar hex={r.hairColorHex} size={42} />

            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, flexWrap: 'wrap' }}>
                <div
                  style={{
                    fontSize: 15,
                    fontWeight: 700,
                    color: 'var(--color-ink)',
                    letterSpacing: '-0.02em',
                  }}
                >
                  {r.customerName || r.customerPhone || '이름 없음'}
                </div>
                {r.hairColorHex && (
                  <HairColorChip hex={r.hairColorHex} name={r.hairColorName} size="sm" />
                )}
              </div>

              {/* 서비스 · 소요시간 · 디자이너 */}
              <div
                style={{
                  fontSize: 12,
                  color: 'var(--color-gray-500)',
                  marginTop: 3,
                  display: 'flex',
                  gap: 8,
                  alignItems: 'center',
                  flexWrap: 'wrap',
                }}
              >
                {r.serviceType && <span>{r.serviceType}</span>}
                {r.serviceType && duration !== null && <Dot />}
                {duration !== null && <span>{duration}분</span>}
                {(r.serviceType || duration !== null) && designerName !== '-' && <Dot />}
                {designerName !== '-' && <span>{designerName}</span>}
              </div>
            </div>

            {/* 상태 chip + ⋮ 메뉴 */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 6, flexShrink: 0 }}>
              <span
                className={`badge ${STATUS_BADGE_CLASS[r.status]}`}
                style={{ fontSize: 11, padding: '4px 9px' }}
              >
                {STATUS_LABEL[r.status]}
              </span>

              <div style={{ position: 'relative' }}>
                <button
                  type="button"
                  onClick={onToggleMenu}
                  aria-label="더보기"
                  disabled={loading}
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 14,
                    border: 'none',
                    background: 'transparent',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--color-gray-500)',
                  }}
                >
                  {loading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <MoreVertical className="w-4 h-4" />
                  )}
                </button>

                {menuOpen && (
                  <>
                    {/* 외부 클릭 닫기용 투명 오버레이 */}
                    <div
                      style={{ position: 'fixed', inset: 0, zIndex: 10 }}
                      onClick={onCloseMenu}
                    />
                    <div
                      style={{
                        position: 'absolute',
                        right: 0,
                        top: '100%',
                        marginTop: 4,
                        width: 168,
                        background: '#FFFFFF',
                        border: '1px solid var(--color-line)',
                        borderRadius: 14,
                        padding: 6,
                        boxShadow: '0 12px 30px -8px rgba(31, 45, 39, 0.18)',
                        zIndex: 20,
                      }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      {/* 상태 변경 */}
                      {nextStatuses.length > 0 && (
                        <>
                          <div
                            style={{
                              padding: '4px 10px',
                              fontSize: 10,
                              fontWeight: 700,
                              color: 'var(--color-gray-500)',
                              letterSpacing: '0.02em',
                            }}
                          >
                            상태 변경
                          </div>
                          {nextStatuses.map((ns) => {
                            const s = STATUS_ACTION_STYLE[ns];
                            const Icon = s.icon;
                            return (
                              <button
                                key={ns}
                                type="button"
                                onClick={() => {
                                  onStatusChange(ns);
                                  onCloseMenu();
                                }}
                                disabled={loading}
                                className={`flex items-center gap-2 w-full px-3 py-2 text-sm rounded-lg ${s.className}`}
                              >
                                <Icon className="w-4 h-4" />
                                {STATUS_LABEL[ns]}
                              </button>
                            );
                          })}
                          <div
                            style={{
                              borderTop: '1px solid var(--color-line)',
                              margin: '4px 2px',
                            }}
                          />
                        </>
                      )}

                      <button
                        type="button"
                        onClick={() => {
                          onEdit();
                          onCloseMenu();
                        }}
                        className="flex items-center gap-2 w-full px-3 py-2 text-sm rounded-lg hover:bg-black/5 dark:hover:bg-white/5"
                      >
                        <Pencil className="w-4 h-4" />
                        수정
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onDelete();
                          onCloseMenu();
                        }}
                        className="flex items-center gap-2 w-full px-3 py-2 text-sm rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-950"
                      >
                        <Trash2 className="w-4 h-4" />
                        삭제
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* 메모 박스 */}
          {r.notes && (
            <div
              style={{
                marginTop: 10,
                padding: '8px 12px',
                background: 'var(--color-warning-light)',
                color: 'var(--color-warning-ink)',
                borderRadius: 12,
                fontSize: 12,
                display: 'flex',
                alignItems: 'flex-start',
                gap: 6,
                lineHeight: 1.45,
              }}
            >
              <StickyNote className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
              <span style={{ flex: 1, wordBreak: 'break-word' }}>{r.notes}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────
// 상태별 시각 매핑 (Playful Mint+Peach)
// ──────────────────────────────────────────────────────────────

function Dot() {
  return (
    <span
      aria-hidden
      style={{
        width: 3,
        height: 3,
        borderRadius: 2,
        background: 'var(--color-gray-500)',
        display: 'inline-block',
      }}
    />
  );
}

const STATUS_LABEL: Record<ReservationStatus, string> = {
  pending: '대기',
  confirmed: '확정',
  completed: '완료',
  cancelled: '취소',
  no_show: '노쇼',
};

const STATUS_BADGE_CLASS: Record<ReservationStatus, string> = {
  pending: 'badge-pending',
  confirmed: 'badge-confirmed',
  completed: 'badge-completed',
  cancelled: 'badge-cancelled',
  no_show: 'badge-no-show',
};

/** 타임라인 좌측 상태 도트 색상 (CSS 변수 직접 참조) */
const STATUS_STYLE: Record<ReservationStatus, { dot: string }> = {
  pending:   { dot: 'oklch(0.79 0.12 40)'  }, // peach
  confirmed: { dot: 'oklch(0.79 0.13 160)' }, // mint
  completed: { dot: 'oklch(0.78 0.10 290)' }, // lilac
  cancelled: { dot: 'oklch(0.82 0.012 160)' }, // gray
  no_show:   { dot: 'oklch(0.72 0.16 10)'  }, // rose
};

/** ⋮ 메뉴 안의 상태 전이 버튼 스타일 (기존 ReservationTable과 동일) */
const STATUS_ACTION_STYLE: Record<ReservationStatus, { icon: typeof CheckCircle2; className: string }> = {
  confirmed: { icon: CircleDot,     className: 'text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950' },
  completed: { icon: CheckCircle2,  className: 'text-green-600 dark:text-green-400 hover:bg-green-50 dark:hover:bg-green-950' },
  cancelled: { icon: XCircle,       className: 'text-orange-600 dark:text-orange-400 hover:bg-orange-50 dark:hover:bg-orange-950' },
  no_show:   { icon: UserX,         className: 'text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950' },
  pending:   { icon: CircleDot,     className: 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-900' },
};
