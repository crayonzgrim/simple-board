/**
 * API Base URL 설정
 *
 * Next.js 환경 변수를 사용하여 환경별로 다른 API URL을 사용합니다.
 *
 * 환경별 분리:
 * - local: 로컬 개발 환경 (localhost:8080)
 * - development: 개발 서버 환경
 * - production: 프로덕션 서버 환경
 *
 * Next.js 환경 변수 규칙:
 * - NEXT_PUBLIC_ 접두사: 브라우저(클라이언트)에서 접근 가능
 * - NEXT_PUBLIC_ 없이: 서버 사이드에서만 접근 가능
 *
 * 우리는 브라우저에서 API를 호출하므로 NEXT_PUBLIC_ 접두사를 사용합니다.
 */

/**
 * 환경 변수에서 API Base URL 가져오기
 * 환경 변수가 설정되지 않은 경우 기본값으로 localhost 사용
 */
export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8080/api/v1";

/**
 * 현재 실행 환경 확인
 * - development: 개발 모드 (npm run dev)
 * - production: 프로덕션 모드 (npm run build && npm start)
 */
export const isDevelopment = process.env.NODE_ENV === "development";
export const isProduction = process.env.NODE_ENV === "production";

/**
 * API 요청 시 사용할 기본 헤더
 */
export const defaultHeaders = {
  "Content-Type": "application/json",
};
