package com.board.board.repository

import com.board.board.domain.Board
import org.springframework.data.jpa.repository.JpaRepository

/**
 * 게시글 Repository 인터페이스
 *
 * JpaRepository를 상속받으면 기본적인 CRUD 메서드가 자동으로 제공됩니다.
 *
 * JpaRepository<Entity 타입, ID 타입>
 * - Board: 다룰 Entity 클래스
 * - Long: Board의 ID 타입
 */
interface BoardRepository: JpaRepository<Board, Long> {}