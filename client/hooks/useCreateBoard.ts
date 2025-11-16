import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createBoard } from "@/lib/api/board";
import { BoardFormData } from "@/types/board";

/**
 * 새 게시글을 생성하는 Hook
 *
 * React Query의 useMutation을 사용하여:
 * - POST 요청으로 게시글 생성
 * - 성공 시 자동으로 게시글 목록 캐시 무효화 (목록 자동 갱신)
 * - 로딩, 성공, 에러 상태 관리
 *
 * useQuery vs useMutation:
 * - useQuery: 데이터 조회(GET) - 자동 실행, 캐싱
 * - useMutation: 데이터 변경(POST/PUT/DELETE) - 수동 실행, 캐싱 무효화
 *
 * @returns {
 *   mutate: 게시글 생성 함수 (콜백 방식)
 *   mutateAsync: 게시글 생성 함수 (Promise 방식)
 *   isPending: 생성 중 여부
 *   isSuccess: 성공 여부
 *   isError: 에러 여부
 *   error: 에러 객체
 * }
 *
 * @example
 * const { mutate, isPending } = useCreateBoard();
 *
 * // 사용 방법 1: mutate (콜백 방식)
 * mutate(
 *   { title: "제목", content: "내용", author: "작성자" },
 *   {
 *     onSuccess: (data) => console.log("생성 성공", data),
 *     onError: (error) => console.error("생성 실패", error)
 *   }
 * );
 *
 * // 사용 방법 2: mutateAsync (async/await 방식)
 * try {
 *   const board = await mutateAsync({ title: "제목", content: "내용", author: "작성자" });
 *   console.log("생성 성공", board);
 * } catch (error) {
 *   console.error("생성 실패", error);
 * }
 */
export function useCreateBoard() {
  // QueryClient: React Query의 캐시를 관리하는 객체
  const queryClient = useQueryClient();

  return useMutation({
    // mutationFn: 실제 API 호출 함수
    mutationFn: (boardData: BoardFormData) => createBoard(boardData),

    // onSuccess: mutation 성공 시 실행되는 콜백
    onSuccess: () => {
      // queryClient.invalidateQueries: 특정 쿼리의 캐시를 무효화
      // ["boards"] 키를 가진 모든 쿼리를 무효화하여 자동으로 다시 조회
      // 결과: 게시글 목록이 자동으로 갱신됨!
      queryClient.invalidateQueries({ queryKey: ["boards"] });
    },
  });
}
