"use client";

import { useParams } from "next/navigation";
import { BoardDetail } from "@/components/board/board-detail";
import { useBoard } from "@/hooks/useBoard";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";

/**
 * 게시글 상세 페이지
 *
 * URL 경로: /board/[id]
 * 동적 라우팅을 사용하여 게시글 ID에 따라 해당 게시글을 표시합니다
 *
 * React Query의 useBoard Hook을 사용하여 백엔드 API에서 게시글을 조회합니다.
 * - 페이지 접속 시마다 API 호출 (staleTime: 0)
 * - 백엔드에서 viewCount 자동 증가
 * - 로딩/에러 상태 자동 관리
 * - 페이지를 떠날 때 목록 캐시 무효화 (최신 viewCount 반영)
 */
export default function BoardDetailPage() {
  const params = useParams();
  const boardId = Number(params.id);
  const queryClient = useQueryClient();

  // useBoard Hook으로 게시글 조회
  // staleTime: 0 설정으로 매번 API 호출 → viewCount 증가
  const { data: board, isLoading, error } = useBoard(boardId);

  // 컴포넌트 unmount 시 목록 캐시 무효화
  // 이유: viewCount가 증가했으므로 목록으로 돌아갈 때 최신 데이터 표시
  useEffect(() => {
    // cleanup 함수: 컴포넌트가 unmount될 때 실행
    return () => {
      queryClient.invalidateQueries({ queryKey: ["boards"] });
    };
  }, [queryClient]);

  // 로딩 중일 때
  if (isLoading) {
    return (
      <div className="container mx-auto py-10 text-center">
        <div className="text-lg">로딩 중...</div>
      </div>
    );
  }

  // 에러 발생 시
  if (error) {
    return (
      <div className="container mx-auto py-10 text-center">
        <h1 className="text-2xl font-bold mb-4 text-red-500">
          에러가 발생했습니다
        </h1>
        <p className="text-muted-foreground">{error.message}</p>
      </div>
    );
  }

  // 게시글이 없는 경우
  if (!board) {
    return (
      <div className="container mx-auto py-10 text-center">
        <h1 className="text-2xl font-bold mb-4">게시글을 찾을 수 없습니다</h1>
        <p className="text-muted-foreground">
          존재하지 않거나 삭제된 게시글입니다.
        </p>
      </div>
    );
  }

  return <BoardDetail board={board} />;
}
