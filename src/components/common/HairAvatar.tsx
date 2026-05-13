interface HairAvatarProps {
  /** 머리 색상 hex (예: '#3D2418'). 없으면 회색 폴백 + ?  */
  hex?: string | null;
  /** 픽셀 단위 정사각 크기 (기본 44) */
  size?: number;
  /** 좌상단 광택 하이라이트 표시 여부 (기본 true) */
  withGloss?: boolean;
  /** 보조 라벨 (스크린 리더용) */
  ariaLabel?: string;
}

/**
 * Playful Mint+Peach 디자인 가이드 §5.3 Hair Color Avatar.
 *
 * 머리 색상을 그대로 시각화한 원형 그라데이션 아바타.
 * 본 앱의 시각 시그니처 — 이름 대신 색으로 고객을 인지하는 핵심 요소.
 *
 * - 라디얼 그라데이션 (좌상단 ~35%/30% 지점이 가장 밝음)
 * - 외곽: 흰 보더 2px + hex@20% 1px
 * - 좌상단 광택 하이라이트(blur 1.5px) 1개
 * - hex가 없을 때는 회색 플레이스홀더 + 작은 `?` 표시
 */
export function HairAvatar({ hex, size = 44, withGloss = true, ariaLabel }: HairAvatarProps) {
  // hex 없을 때 회색 폴백
  if (!hex) {
    return (
      <div
        role="img"
        aria-label={ariaLabel ?? '머리 색상 미지정'}
        style={{
          width: size,
          height: size,
          borderRadius: size / 2,
          flexShrink: 0,
          background: '#E8EFEB',
          boxShadow: '0 0 0 2px #fff, 0 0 0 3px rgba(31, 45, 39, 0.08)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#6E7D74',
          fontSize: Math.max(11, size * 0.32),
          fontWeight: 700,
        }}
      >
        ?
      </div>
    );
  }

  // 색상이 있는 일반 케이스
  // color-mix(in oklab, ...)는 모던 브라우저(Safari 16.4+, Chrome 111+) 지원.
  // iOS WKWebView 14~16에서도 fallback 필요할 수 있어, 안전한 LCH 보간 대신
  // 단순 그라데이션 양 끝을 미리 계산해 두는 방식도 검토 가능하지만,
  // 현재 타겟 iOS 14+ WKWebView에서 color-mix를 못 쓰면 균일색으로 렌더되도록
  // background-color 기본값을 함께 둔다.
  const background = `radial-gradient(circle at 35% 30%, color-mix(in oklab, ${hex} 75%, white) 0%, ${hex} 45%, color-mix(in oklab, ${hex} 75%, black) 100%)`;

  return (
    <div
      role="img"
      aria-label={ariaLabel ?? `머리 색상 ${hex}`}
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        flexShrink: 0,
        position: 'relative',
        backgroundColor: hex,
        backgroundImage: background,
        boxShadow: `inset 0 -2px 4px rgba(0,0,0,0.18), 0 0 0 2px #fff, 0 0 0 3px ${hex}33`,
      }}
    >
      {withGloss && (
        <div
          aria-hidden
          style={{
            position: 'absolute',
            top: '14%',
            left: '22%',
            width: '32%',
            height: '14%',
            background: 'rgba(255, 255, 255, 0.55)',
            borderRadius: '50%',
            filter: 'blur(1.5px)',
            pointerEvents: 'none',
          }}
        />
      )}
    </div>
  );
}
