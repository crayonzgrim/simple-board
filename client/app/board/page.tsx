"use client";

import { BoardListHeader } from "@/components/board/board-list-header";
import { BoardListTable } from "@/components/board/board-list-table";
import { useBoards } from "@/hooks/useBoards";

/**
 * 게시글 목록 페이지
 *
 * React Query의 useBoards Hook을 사용하여 백엔드 API에서 게시글 목록을 조회합니다.
 * - 로딩 중일 때는 "로딩 중..." 메시지 표시
 * - 에러 발생 시 에러 메시지 표시
 * - 데이터 로드 완료 시 게시글 목록 테이블 표시
 */
export default function BoardPage() {
  // useBoards Hook 사용하여 게시글 목록 조회
  // data: 서버에서 받아온 게시글 배열 (Board[])
  // isLoading: 데이터를 불러오는 중인지 여부
  // error: 에러가 발생했는지 여부
  const { data: boards, isLoading, error } = useBoards();

  // 로딩 중일 때 표시할 UI
  if (isLoading) {
    return (
      <div className="container mx-auto py-10">
        <BoardListHeader />
        <div className="text-center py-10">로딩 중...</div>
      </div>
    );
  }

  // 에러 발생 시 표시할 UI
  if (error) {
    return (
      <div className="container mx-auto py-10">
        <BoardListHeader />
        <div className="text-center py-10 text-red-500">
          에러가 발생했습니다: {error.message}
        </div>
      </div>
    );
  }

  // 데이터 로드 완료 시 게시글 목록 표시
  return (
    <div className="container mx-auto py-10">
      <BoardListHeader />
      <BoardListTable boards={boards || []} />
    </div>
  );
}
