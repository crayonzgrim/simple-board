"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

/**
 * 게시판 목록 상단 헤더 컴포넌트
 * - 게시판 제목과 글쓰기 버튼을 표시합니다
 */
export function BoardListHeader() {
  return (
    <div className="flex items-center justify-between mb-6">
      <div>
        <h1 className="text-3xl font-bold">게시판</h1>
        <p className="text-muted-foreground mt-1">
          자유롭게 글을 작성하고 공유해보세요
        </p>
      </div>
      <Link href="/board/new">
        <Button>글쓰기</Button>
      </Link>
    </div>
  );
}
