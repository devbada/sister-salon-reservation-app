import { HAIR_PALETTE } from '../../lib/hairPalette';

interface HairColorPickerProps {
  /** 현재 선택된 hex (없으면 미선택 상태) */
  value?: string | null;
  /** 선택 시 (hex, name) 둘 다 전달 */
  onChange: (hex: string, name: string) => void;
}

/**
 * 신규/수정 모달용 머리 색상 선택기 (DESIGN.md §5.3 후반부).
 *
 * 8개 색상 원형 셀을 8col grid로 나열. 선택 시 ink 보더 + outer mint ring으로 강조.
 */
export function HairColorPicker({ value, onChange }: HairColorPickerProps) {
  const selectedName =
    HAIR_PALETTE.find((c) => c.hex.toLowerCase() === (value ?? '').toLowerCase())?.name;

  return (
    <div>
      <div
        style={{
          fontSize: 12,
          fontWeight: 700,
          color: 'var(--color-ink)',
          marginBottom: 8,
          display: 'flex',
          alignItems: 'center',
          gap: 6,
        }}
      >
        <span
          aria-hidden
          style={{
            width: 14,
            height: 14,
            borderRadius: 7,
            background: `conic-gradient(${HAIR_PALETTE.map((h) => h.hex).join(',')})`,
          }}
        />
        머리 색상
        <span style={{ color: 'var(--color-gray-500)', fontWeight: 600, fontSize: 11 }}>
          · {selectedName ?? '선택 안 함'}
        </span>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(8, 1fr)',
          gap: 8,
        }}
      >
        {HAIR_PALETTE.map((h) => {
          const selected = value?.toLowerCase() === h.hex.toLowerCase();
          return (
            <button
              key={h.hex}
              type="button"
              title={h.name}
              aria-label={`${h.name} 선택`}
              aria-pressed={selected}
              onClick={() => onChange(h.hex, h.name)}
              style={{
                aspectRatio: '1',
                borderRadius: '50%',
                padding: 0,
                cursor: 'pointer',
                background: `radial-gradient(circle at 35% 30%, color-mix(in oklab, ${h.hex} 75%, white), ${h.hex} 50%, color-mix(in oklab, ${h.hex} 75%, black))`,
                backgroundColor: h.hex,
                border: selected ? `2.5px solid var(--color-ink)` : '2px solid #fff',
                boxShadow: selected
                  ? `0 0 0 2px var(--color-primary-400), inset 0 -2px 3px rgba(0,0,0,0.2)`
                  : `0 0 0 1px var(--color-line), inset 0 -2px 3px rgba(0,0,0,0.18)`,
                transition: 'transform 0.15s ease',
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
