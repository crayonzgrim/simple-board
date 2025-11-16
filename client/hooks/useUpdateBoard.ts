import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateBoard } from "@/lib/api/board";
import { BoardFormData } from "@/types/board";

/**
 * updateBoard mutation에 전달할 매개변수 타입
 */
interface UpdateBoardParams {
  id: number;
  boardData: Omit<BoardFormData, "author">; // author는 수정 불가
}

/**
 * 게시글을 수정하는 Hook
 *
 * React Query의 useMutation을 사용하여:
 * - PUT 요청으로 게시글 수정
 * - 성공 시 해당 게시글 캐시와 목록 캐시 무효화 (자동 갱신)
 * - 로딩, 성공, 에러 상태 관리
 *
 * 주의사항:
 * - author(작성자)는 수정할 수 없습니다 (백엔드 API 정책)
 * - title(제목)과 content(내용)만 수정 가능
 *
 * @returns {
 *   mutate: 게시글 수정 함수 (콜백 방식)
 *   mutateAsync: 게시글 수정 함수 (Promise 방식)
 *   isPending: 수정 중 여부
 *   isSuccess: 성공 여부
 *   isError: 에러 여부
 *   error: 에러 객체
 * }
 *
 * @example
 * const { mutate, isPending } = useUpdateBoard();
 *
 * // 사용 방법 1: mutate (콜백 방식)
 * mutate(
 *   { id: 1, boardData: { title: "수정된 제목", content: "수정된 내용" } },
 *   {
 *     onSuccess: (data) => console.log("수정 성공", data),
 *     onError: (error) => console.error("수정 실패", error)
 *   }
 * );
 *
 * // 사용 방법 2: mutateAsync (async/await 방식)
 * try {
 *   const board = await mutateAsync({
 *     id: 1,
 *     boardData: { title: "수정된 제목", content: "수정된 내용" }
 *   });
 *   console.log("수정 성공", board);
 * } catch (error) {
 *   console.error("수정 실패", error);
 * }
 */
export function useUpdateBoard() {
  const queryClient = useQueryClient();

  return useMutation({
    // mutationFn: 실제 API 호출 함수
    // { id, boardData }를 받아서 updateBoard API 호출
    mutationFn: ({ id, boardData }: UpdateBoardParams) =>
      updateBoard(id, boardData),

    // onSuccess: mutation 성공 시 실행되는 콜백
    onSuccess: (data) => {
      // 1. 수정된 게시글의 캐시 무효화
      //    ["boards", id] 키를 가진 쿼리 무효화 → 상세 페이지 자동 갱신
      queryClient.invalidateQueries({ queryKey: ["boards", data.id] });

      // 2. 게시글 목록 캐시 무효화
      //    ["boards"] 키를 가진 쿼리 무효화 → 목록 페이지 자동 갱신
      queryClient.invalidateQueries({ queryKey: ["boards"] });
    },
  });
}
