import type { CustomerFilter } from '../../types';

interface CustomerFilterTabsProps {
  value: CustomerFilter;
  onChange: (value: CustomerFilter) => void;
  counts: Record<CustomerFilter, number>;
}

const TABS: { id: CustomerFilter; label: string }[] = [
  { id: 'all', label: '전체' },
  { id: 'vip', label: 'VIP' },
  { id: 'visited_this_month', label: '이번 달 방문' },
  { id: 'new_this_month', label: '신규' },
];

/**
 * Playful 톤의 가로 스크롤 필터 탭.
 *
 * - 비활성: 흰 배경 + 1px line + ink 텍스트 + 회색 카운트
 * - 활성: ink 배경 + 흰 텍스트 + mint 카운트 배지
 */
export function CustomerFilterTabs({ value, onChange, counts }: CustomerFilterTabsProps) {
  return (
    <div
      style={{
        display: 'flex',
        gap: 8,
        overflowX: 'auto',
        paddingBottom: 4,
        WebkitOverflowScrolling: 'touch',
      }}
    >
      {TABS.map((t) => {
        const active = value === t.id;
        const count = counts[t.id] ?? 0;
        return (
          <button
            key={t.id}
            type="button"
            onClick={() => onChange(t.id)}
            aria-pressed={active}
            style={{
              flexShrink: 0,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '8px 14px',
              borderRadius: 999,
              background: active ? 'var(--color-ink)' : '#FFFFFF',
              color: active ? '#FFFFFF' : 'var(--color-ink)',
              border: active ? 'none' : '1px solid var(--color-line)',
              fontSize: 13,
              fontWeight: 700,
              cursor: 'pointer',
              letterSpacing: '-0.01em',
              transition: 'all 0.15s ease',
            }}
          >
            <span>{t.label}</span>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                minWidth: 18,
                padding: '0 6px',
                height: 18,
                borderRadius: 9,
                fontSize: 11,
                fontWeight: 800,
                background: active ? 'var(--color-primary-400)' : 'var(--color-bg)',
                color: active ? 'var(--color-ink)' : 'var(--color-gray-500)',
                border: active ? 'none' : '1px solid var(--color-line)',
              }}
            >
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
