"use client";

import Link from "next/link";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Board } from "@/types/board";

interface BoardListTableProps {
  boards: Board[];
}

/**
 * 게시글 목록을 테이블 형태로 표시하는 컴포넌트
 * @param boards - 표시할 게시글 목록 배열
 */
export function BoardListTable({ boards }: BoardListTableProps) {
  /**
   * 날짜를 'YYYY-MM-DD' 형식으로 포맷팅
   */
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("ko-KR", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });
  };

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[80px]">번호</TableHead>
            <TableHead>제목</TableHead>
            <TableHead className="w-[120px]">작성자</TableHead>
            <TableHead className="w-[120px]">작성일</TableHead>
            <TableHead className="w-[80px]">조회수</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {boards.length === 0 ? (
            <TableRow>
              <TableCell colSpan={5} className="text-center text-muted-foreground py-8">
                게시글이 없습니다
              </TableCell>
            </TableRow>
          ) : (
            boards.map((board) => (
              <TableRow key={board.id} className="cursor-pointer hover:bg-muted/50">
                <TableCell>{board.id}</TableCell>
                <TableCell>
                  <Link
                    href={`/board/${board.id}`}
                    className="hover:underline font-medium"
                  >
                    {board.title}
                  </Link>
                </TableCell>
                <TableCell>{board.author}</TableCell>
                <TableCell className="text-muted-foreground">
                  {formatDate(board.createdAt)}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {board.viewCount}
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
