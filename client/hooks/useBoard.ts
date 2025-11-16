import { useQuery } from "@tanstack/react-query";
import { fetchBoardById } from "@/lib/api/board";

/**
 * 단일 게시글을 조회하는 Hook
 *
 * React Query의 useQuery를 사용하여:
 * - ID로 특정 게시글 조회
 * - 자동으로 로딩 상태 관리
 * - 에러 상태 관리
 * - staleTime: 0으로 매번 새로 조회 (viewCount 증가)
 *
 * 목록 캐시 무효화는 하지 않습니다:
 * - 이유: viewCount는 실시간 반영보다 성능이 중요
 * - 사용자가 목록을 새로고침하면 최신 데이터 표시
 * - 또는 목록의 staleTime이 지나면 자동 갱신
 *
 * @param id 조회할 게시글 ID
 * @returns {
 *   data: 게시글 정보 (Board)
 *   isLoading: 로딩 중 여부
 *   error: 에러 객체
 *   refetch: 수동으로 다시 불러오기
 * }
 *
 * @example
 * const { data: board, isLoading, error } = useBoard(1);
 */
export function useBoard(id: number) {
  return useQuery({
    // queryKey: ["boards", id] - "boards" 목록의 특정 ID
    // 배열의 두 번째 요소로 ID를 넣어서 각 게시글을 구분
    queryKey: ["boards", id],

    // queryFn: 실제 데이터를 가져오는 함수
    // id를 인자로 전달하여 특정 게시글 조회
    queryFn: () => fetchBoardById(id),

    // enabled: 쿼리 실행 여부를 결정
    // id가 유효한 경우에만 API 호출 (0이나 undefined 방지)
    enabled: !!id,

    // 조회수 증가를 위한 설정
    // staleTime: 0 → 데이터를 항상 "오래됨"으로 간주
    // 결과: 컴포넌트가 마운트될 때마다 API 호출 → viewCount 증가!
    staleTime: 0,

    // gcTime: 캐시 유지 시간은 기본값(10분) 사용
    // 뒤로가기 등으로 다시 접근할 때 빠른 렌더링을 위해 캐시는 유지
  });
}
