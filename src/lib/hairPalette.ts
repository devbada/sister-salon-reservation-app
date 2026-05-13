import type { HairColor } from '../types';

/**
 * Playful Mint+Peach 디자인 가이드(DESIGN.md §2.4)의 8종 머리 색상 팔레트.
 *
 * 자유 입력은 금지 — 본 앱의 시각 시그니처를 유지하기 위해 이 팔레트 안의 색상만 사용한다.
 * 신규 색상을 추가하고 싶다면 여기에 항목을 추가하고, 화면 코드는 변경 없이 자동 반영된다.
 */
export const HAIR_PALETTE: readonly HairColor[] = [
  { name: '내추럴 블랙',   hex: '#1A1612' },
  { name: '다크 브라운',   hex: '#3D2418' },
  { name: '카라멜 브라운', hex: '#8B5A2E' },
  { name: '애쉬 블론드',   hex: '#B8A788' },
  { name: '로즈 골드',     hex: '#C88878' },
  { name: '레드 카퍼',     hex: '#B04A2A' },
  { name: '라벤더',        hex: '#9883B8' },
  { name: '민트 블루',     hex: '#7BAFB0' },
] as const;

/**
 * hex 값으로 팔레트 항목을 찾아 반환한다. 대소문자 무시.
 * 팔레트에 없는 hex가 들어오면 undefined.
 */
export function findHairColor(hex?: string | null): HairColor | undefined {
  if (!hex) return undefined;
  const target = hex.toLowerCase();
  return HAIR_PALETTE.find((c) => c.hex.toLowerCase() === target);
}

/**
 * 팔레트에 없는 hex일 경우 표시용 이름의 폴백.
 */
export function hairColorLabel(hex?: string | null, fallbackName?: string | null): string {
  if (!hex) return '미지정';
  const found = findHairColor(hex);
  return found?.name ?? fallbackName ?? '기타';
}
