import { fetchBoards } from "@/lib/api/board";
import { useQuery } from "@tanstack/react-query";

/**
 * 전체 게시글 목록을 조회하는 Hook
 *
 * React Query의 useQuery를 사용하여:
 * - 자동으로 로딩 상태 관리
 * - 에러 상태 관리
 * - 캐싱 및 자동 refetch
 */
export function useBoards() {
  return useQuery({
    queryKey: ["boards"],
    queryFn: fetchBoards,
  });
}
