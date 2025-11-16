"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Board } from "@/types/board";

interface BoardDetailProps {
  board: Board;
}

/**
 * 게시글 상세 내용을 표시하는 컴포넌트
 * @param board - 표시할 게시글 데이터
 */
export function BoardDetail({ board }: BoardDetailProps) {
  const router = useRouter();

  /**
   * 날짜를 'YYYY년 MM월 DD일 HH:mm' 형식으로 포맷팅
   */
  const formatDateTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString("ko-KR", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  /**
   * 게시글 삭제 처리
   * TODO: 백엔드 API 연동 후 실제 삭제 로직 구현 예정
   */
  const handleDelete = () => {
    if (confirm("정말 이 게시글을 삭제하시겠습니까?")) {
      // TODO: 백엔드 API 호출하여 삭제
      alert("삭제 기능은 백엔드 연동 후 구현됩니다");
      // router.push("/board");
    }
  };

  return (
    <div className="container mx-auto py-10 max-w-4xl">
      {/* 상단 액션 버튼 */}
      <div className="flex justify-between items-center mb-6">
        <Button variant="outline" onClick={() => router.back()}>
          ← 목록으로
        </Button>
        <div className="flex gap-2">
          <Link href={`/board/${board.id}/edit`}>
            <Button variant="outline">수정</Button>
          </Link>
          <Button variant="destructive" onClick={handleDelete}>
            삭제
          </Button>
        </div>
      </div>

      {/* 게시글 카드 */}
      <Card>
        <CardHeader>
          {/* 제목 */}
          <h1 className="text-3xl font-bold mb-4">{board.title}</h1>

          {/* 메타 정보 */}
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span>작성자: {board.author}</span>
            <span>•</span>
            <span>작성일: {formatDateTime(board.createdAt)}</span>
            <span>•</span>
            <span>조회수: {board.viewCount}</span>
          </div>

          {/* 수정일이 작성일과 다른 경우 표시 */}
          {board.updatedAt !== board.createdAt && (
            <div className="text-sm text-muted-foreground mt-1">
              수정일: {formatDateTime(board.updatedAt)}
            </div>
          )}
        </CardHeader>

        <Separator />

        {/* 게시글 내용 */}
        <CardContent className="pt-6">
          <div className="prose max-w-none">
            <p className="whitespace-pre-wrap text-base leading-7">
              {board.content}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
