import { findHairColor, hairColorLabel } from '../../lib/hairPalette';

interface HairColorChipProps {
  hex?: string | null;
  /** DB에 저장된 보조 이름 — 팔레트에 없는 hex에 대한 폴백 표시명 */
  name?: string | null;
  size?: 'xs' | 'sm';
}

/**
 * Playful Mint+Peach §5.4 TimelineEntry 카드 내부의 인라인 hair color 칩.
 *
 * 좌측 8px 원형 dot + 우측 색상 이름. 보더 1px line, full pill, 매우 작은 폰트.
 */
export function HairColorChip({ hex, name, size = 'sm' }: HairColorChipProps) {
  if (!hex) return null;

  // 팔레트에 있으면 정확한 이름, 없으면 DB 이름 또는 '기타'
  const label = findHairColor(hex)?.name ?? hairColorLabel(hex, name);
  const fontSize = size === 'xs' ? 9 : 10;
  const dotSize = size === 'xs' ? 7 : 8;

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 5,
        padding: size === 'xs' ? '2px 7px 2px 5px' : '2px 8px 2px 6px',
        borderRadius: 999,
        background: 'var(--color-bg)',
        border: '1px solid var(--color-line)',
        whiteSpace: 'nowrap',
        lineHeight: 1.4,
      }}
    >
      <span
        aria-hidden
        style={{
          width: dotSize,
          height: dotSize,
          borderRadius: dotSize / 2,
          background: hex,
          boxShadow: 'inset 0 -1px 1px rgba(0,0,0,0.2)',
          flexShrink: 0,
        }}
      />
      <span
        style={{
          fontSize,
          fontWeight: 700,
          color: 'var(--color-gray-500)',
          letterSpacing: '-0.01em',
        }}
      >
        {label}
      </span>
    </span>
  );
}
