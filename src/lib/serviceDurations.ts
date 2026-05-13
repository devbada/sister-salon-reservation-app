/**
 * 서비스별 임시 소요시간 매핑 (분 단위).
 *
 * 본 매핑은 reservations.duration 컬럼이 DB에 추가되기 전까지의 임시 표시용이다.
 * 추후 도메인 확장 시 (Phase D 등) DB에 duration 컬럼을 추가하고 본 파일은 제거한다.
 *
 * DESIGN.md §9.2 서비스 카탈로그를 따른다.
 */
export const SERVICE_DURATIONS: Record<string, number> = {
  '커트': 40,
  '뿌리염색': 90,
  '전체염색': 120,
  '염색': 90,
  '펌': 120,
  '디지털펌': 150,
  '클리닉': 60,
  '드라이': 30,
  '스타일링': 30,
  '트리트먼트': 50,
  '커트 + 클리닉': 70,
};

/**
 * 서비스명으로 예상 소요시간(분)을 반환한다.
 * 매핑에 없으면 null을 반환하므로, 호출자는 null 처리(미표시)를 한다.
 */
export function estimateDuration(serviceType?: string | null): number | null {
  if (!serviceType) return null;
  return SERVICE_DURATIONS[serviceType] ?? null;
}
