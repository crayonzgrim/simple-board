/**
 * 게시글 타입 정의
 */
export interface Board {
  id: number;
  title: string;
  content: string;
  author: string;
  createdAt: string;
  updatedAt: string;
  viewCount: number;
}

/**
 * 게시글 작성/수정 시 사용하는 타입
 * id, createdAt, updatedAt, viewCount는 서버에서 자동으로 생성됩니다
 */
export interface BoardFormData {
  title: string;
  content: string;
  author: string;
}

/**
 * 게시글 목록 조회 시 사용하는 파라미터 타입
 */
export interface BoardListParams {
  page?: number;
  size?: number;
  sort?: 'latest' | 'oldest' | 'popular';
}
