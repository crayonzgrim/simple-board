import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteBoard } from "@/lib/api/board";

/**
 * 게시글을 삭제하는 Hook
 *
 * React Query의 useMutation을 사용하여:
 * - DELETE 요청으로 게시글 삭제
 * - 성공 시 해당 게시글 캐시와 목록 캐시 무효화 (자동 갱신)
 * - 로딩, 성공, 에러 상태 관리
 *
 * 주의사항:
 * - 삭제는 되돌릴 수 없으므로 확인 절차 필요
 * - 일반적으로 사용자에게 확인 모달을 보여준 후 삭제 실행
 *
 * @returns {
 *   mutate: 게시글 삭제 함수 (콜백 방식)
 *   mutateAsync: 게시글 삭제 함수 (Promise 방식)
 *   isPending: 삭제 중 여부
 *   isSuccess: 성공 여부
 *   isError: 에러 여부
 *   error: 에러 객체
 * }
 *
 * @example
 * const { mutate, isPending } = useDeleteBoard();
 *
 * // 사용 방법 1: mutate (콜백 방식)
 * const handleDelete = (id: number) => {
 *   if (confirm("정말 삭제하시겠습니까?")) {
 *     mutate(id, {
 *       onSuccess: () => {
 *         console.log("삭제 성공");
 *         router.push("/board"); // 목록으로 이동
 *       },
 *       onError: (error) => console.error("삭제 실패", error)
 *     });
 *   }
 * };
 *
 * // 사용 방법 2: mutateAsync (async/await 방식)
 * const handleDelete = async (id: number) => {
 *   if (confirm("정말 삭제하시겠습니까?")) {
 *     try {
 *       await mutateAsync(id);
 *       console.log("삭제 성공");
 *       router.push("/board");
 *     } catch (error) {
 *       console.error("삭제 실패", error);
 *     }
 *   }
 * };
 */
export function useDeleteBoard() {
  const queryClient = useQueryClient();

  return useMutation({
    // mutationFn: 실제 API 호출 함수
    // id를 받아서 deleteBoard API 호출
    mutationFn: (id: number) => deleteBoard(id),

    // onSuccess: mutation 성공 시 실행되는 콜백
    // 삭제된 게시글의 id를 variables로 받음
    onSuccess: (_, deletedId) => {
      // 1. 삭제된 게시글의 캐시 제거
      //    해당 게시글의 상세 정보 캐시를 완전히 제거
      queryClient.removeQueries({ queryKey: ["boards", deletedId] });

      // 2. 게시글 목록 캐시 무효화
      //    ["boards"] 키를 가진 쿼리 무효화 → 목록 페이지 자동 갱신
      //    삭제된 게시글이 목록에서 사라짐
      queryClient.invalidateQueries({ queryKey: ["boards"] });
    },
  });
}
