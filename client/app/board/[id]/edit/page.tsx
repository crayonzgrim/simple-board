"use client";

import { useParams } from "next/navigation";
import { BoardForm } from "@/components/board/board-form";
import { Board, BoardFormData } from "@/types/board";

/**
 * 게시글 수정 페이지
 *
 * URL 경로: /board/[id]/edit
 * 기존 게시글을 수정하는 페이지입니다
 *
 * 현재는 임시 데이터를 사용하고 있으며,
 * 백엔드 API 연동 후 실제 데이터를 가져올 예정입니다
 */
export default function BoardEditPage() {
  const params = useParams();
  const boardId = Number(params.id);

  // TODO: 백엔드 API 연동 후 실제 데이터로 교체 예정
  // 현재는 UI 확인을 위한 임시 데이터입니다
  const mockBoards: Board[] = [
    {
      id: 1,
      title: "게시판 프로젝트 시작",
      content: "CRUD 게시판을 만들어봅시다",
      author: "관리자",
      createdAt: "2024-01-10T08:00:00",
      updatedAt: "2024-01-10T08:00:00",
      viewCount: 201,
    },
    {
      id: 2,
      title: "Tailwind CSS 커스터마이징",
      content: "프로젝트에 맞게 Tailwind를 커스터마이징하는 방법",
      author: "디자이너",
      createdAt: "2024-01-12T14:45:00",
      updatedAt: "2024-01-12T14:45:00",
      viewCount: 67,
    },
  ];

  // ID에 해당하는 게시글 찾기
  const board = mockBoards.find((b) => b.id === boardId);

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

  // Board 타입을 BoardFormData 형태로 변환
  const initialData: BoardFormData & { id: number } = {
    id: board.id,
    title: board.title,
    content: board.content,
    author: board.author,
  };

  return <BoardForm initialData={initialData} isEditMode={true} />;
}
