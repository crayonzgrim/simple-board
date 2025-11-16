/**
 * Board 관련 Custom Hooks
 *
 * 이 파일에서 모든 board hooks를 export하여
 * 다른 파일에서 쉽게 import할 수 있도록 합니다
 *
 * @example
 * // 개별 import
 * import { useBoards } from "@/hooks/useBoards";
 *
 * // 한 번에 여러 개 import
 * import { useBoards, useBoard, useCreateBoard } from "@/hooks";
 */

export { useBoards } from "./useBoards";
export { useBoard } from "./useBoard";
export { useCreateBoard } from "./useCreateBoard";
export { useUpdateBoard } from "./useUpdateBoard";
export { useDeleteBoard } from "./useDeleteBoard";
