"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useCreateBoard } from "@/hooks/useCreateBoard";
import { useUpdateBoard } from "@/hooks/useUpdateBoard";
import { BoardFormData } from "@/types/board";
import { useRouter } from "next/navigation";
import { useState } from "react";

interface BoardFormProps {
  /**
   * 수정 모드일 경우 기존 데이터를 전달받습니다
   */
  initialData?: BoardFormData & { id?: number };
  /**
   * 수정 모드 여부 (true: 수정, false: 작성)
   */
  isEditMode?: boolean;
}

/**
 * 게시글 작성/수정 폼 컴포넌트
 *
 * - 작성 모드: initialData 없이 사용
 * - 수정 모드: initialData와 isEditMode=true로 사용
 *
 * @param initialData - 수정할 게시글의 초기 데이터 (수정 모드에서만 사용)
 * @param isEditMode - 수정 모드 여부
 */
export function BoardForm({ initialData, isEditMode = false }: BoardFormProps) {
  const router = useRouter();

  // React Query Mutation Hooks
  const { mutate: createBoard, isPending: isCreating } = useCreateBoard();
  const { mutate: updateBoard, isPending: isUpdating } = useUpdateBoard();

  // 폼 입력 상태 관리
  const [formData, setFormData] = useState<BoardFormData>({
    title: initialData?.title || "",
    content: initialData?.content || "",
    author: initialData?.author || "",
  });

  // 로딩 상태: 생성 중이거나 수정 중일 때
  const isSubmitting = isCreating || isUpdating;

  /**
   * 입력 필드 변경 핸들러
   */
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  /**
   * 폼 유효성 검사
   * @returns 유효하면 true, 아니면 false
   */
  const validateForm = (): boolean => {
    if (!formData.title.trim()) {
      alert("제목을 입력해주세요");
      return false;
    }
    if (!formData.content.trim()) {
      alert("내용을 입력해주세요");
      return false;
    }
    if (!formData.author.trim()) {
      alert("작성자를 입력해주세요");
      return false;
    }
    return true;
  };

  /**
   * 폼 제출 처리
   * React Query의 useMutation을 사용하여 게시글 생성/수정
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // 유효성 검사
    if (!validateForm()) {
      return;
    }

    if (isEditMode && initialData?.id) {
      // 수정 모드: useUpdateBoard 사용
      updateBoard(
        {
          id: initialData.id,
          boardData: {
            title: formData.title,
            content: formData.content,
          },
        },
        {
          onSuccess: (data) => {
            alert("게시글이 수정되었습니다!");
            router.push(`/board/${data.id}`); // 수정된 게시글 상세 페이지로 이동
          },
          onError: (error) => {
            console.error("수정 실패:", error);
            alert(`수정 실패: ${error.message}`);
          },
        }
      );
    } else {
      // 작성 모드: useCreateBoard 사용
      createBoard(formData, {
        onSuccess: () => {
          alert("게시글이 작성되었습니다!");
          router.push(`/board`);
        },
        onError: (error) => {
          console.error("작성 실패:", error);
          alert(`작성 실패: ${error.message}`);
        },
      });
    }
  };

  return (
    <div className="container mx-auto py-10 max-w-4xl">
      {/* 상단 제목 */}
      <div className="mb-6">
        <Button variant="outline" onClick={() => router.back()}>
          ← 뒤로가기
        </Button>
      </div>

      {/* 폼 카드 */}
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">
            {isEditMode ? "게시글 수정" : "게시글 작성"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* 제목 입력 */}
            <div className="space-y-2">
              <Label htmlFor="title">
                제목 <span className="text-red-500">*</span>
              </Label>
              <Input
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="제목을 입력하세요"
                maxLength={100}
                disabled={isSubmitting}
              />
            </div>

            {/* 작성자 입력 */}
            <div className="space-y-2">
              <Label htmlFor="author">
                작성자 <span className="text-red-500">*</span>
              </Label>
              <Input
                id="author"
                name="author"
                value={formData.author}
                onChange={handleChange}
                placeholder="작성자 이름을 입력하세요"
                maxLength={50}
                disabled={isSubmitting || isEditMode} // 수정 모드에서는 작성자 변경 불가
              />
              {isEditMode && (
                <p className="text-sm text-muted-foreground">
                  작성자는 수정할 수 없습니다
                </p>
              )}
            </div>

            {/* 내용 입력 */}
            <div className="space-y-2">
              <Label htmlFor="content">
                내용 <span className="text-red-500">*</span>
              </Label>
              <Textarea
                id="content"
                name="content"
                value={formData.content}
                onChange={handleChange}
                placeholder="내용을 입력하세요"
                rows={15}
                disabled={isSubmitting}
              />
            </div>

            {/* 제출 버튼 */}
            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => router.back()}
                disabled={isSubmitting}
              >
                취소
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting
                  ? "처리 중..."
                  : isEditMode
                    ? "수정하기"
                    : "작성하기"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
