import { Board, BoardFormData } from "@/types/board";
import { API_BASE_URL } from "./base";

/**
 * 백엔드 API의 기본 URL
 * 환경 변수에 따라 자동으로 설정됩니다 (base.ts 참조)
 */

/**
 * 백엔드 API의 응답 타입
 * 백엔드 BoardResponseDto와 동일한 구조
 */
interface BoardResponse {
  id: number;
  title: string;
  content: string;
  author: string;
  viewCount: number;
  createdAt: string;
  updatedAt: string;
}

/**
 * API 응답을 프론트엔드 Board 타입으로 변환
 */
function mapToBoard(response: BoardResponse): Board {
  return {
    id: response.id,
    title: response.title,
    content: response.content,
    author: response.author,
    viewCount: response.viewCount,
    createdAt: response.createdAt,
    updatedAt: response.updatedAt,
  };
}

/**
 * 전체 게시글 조회
 *
 * GET /api/v1/boards
 *
 * @returns 게시글 목록
 */
export async function fetchBoards(): Promise<Board[]> {
  const response = await fetch(`${API_BASE_URL}/boards`);

  if (!response.ok) {
    throw new Error("게시글 목록을 불러오는데 실패했습니다");
  }

  const data: BoardResponse[] = await response.json();
  return data.map(mapToBoard);
}

/**
 * ID로 게시글 조회
 *
 * GET /api/v1/boards/{id}
 *
 * @param id 조회할 게시글 ID
 * @returns 게시글 정보
 */
export async function fetchBoardById(id: number): Promise<Board> {
  const response = await fetch(`${API_BASE_URL}/boards/${id}`);

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error("게시글을 찾을 수 없습니다");
    }
    throw new Error("게시글을 불러오는데 실패했습니다");
  }

  const data: BoardResponse = await response.json();
  return mapToBoard(data);
}

/**
 * 게시글 생성
 *
 * POST /api/v1/boards
 *
 * @param boardData 생성할 게시글 데이터
 * @returns 생성된 게시글 정보
 */
export async function createBoard(boardData: BoardFormData): Promise<Board> {
  const response = await fetch(`${API_BASE_URL}/boards`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(boardData),
  });

  if (!response.ok) {
    throw new Error("게시글 작성에 실패했습니다");
  }

  const data: BoardResponse = await response.json();
  return mapToBoard(data);
}

/**
 * 게시글 수정
 *
 * PUT /api/v1/boards/{id}
 *
 * @param id 수정할 게시글 ID
 * @param boardData 수정할 데이터 (title, content만 포함)
 * @returns 수정된 게시글 정보
 */
export async function updateBoard(
  id: number,
  boardData: Omit<BoardFormData, "author">
): Promise<Board> {
  const response = await fetch(`${API_BASE_URL}/boards/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(boardData),
  });

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error("게시글을 찾을 수 없습니다");
    }
    throw new Error("게시글 수정에 실패했습니다");
  }

  const data: BoardResponse = await response.json();
  return mapToBoard(data);
}

/**
 * 게시글 삭제
 *
 * DELETE /api/v1/boards/{id}
 *
 * @param id 삭제할 게시글 ID
 */
export async function deleteBoard(id: number): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/boards/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error("게시글을 찾을 수 없습니다");
    }
    throw new Error("게시글 삭제에 실패했습니다");
  }
}
