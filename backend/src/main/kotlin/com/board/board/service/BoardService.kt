package com.board.board.service

import com.board.board.dto.BoardCreateRequestDto
import com.board.board.dto.BoardResponseDto
import com.board.board.dto.BoardUpdateRequestDto
import com.board.board.repository.BoardRepository
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional

@Service
@Transactional(readOnly = true)
class BoardService(
    private val boardRepository: BoardRepository
) {

    // 게시글 생성
    @Transactional
    fun createBoard(request: BoardCreateRequestDto): BoardResponseDto {
        // 1. DTO -> Entity 변환
        val board = request.toEntity()

        // 2. DB 저장
        val savedBoard = boardRepository.save(board)

        // 3. Entity -> Response DTO 변환
        return BoardResponseDto.from(savedBoard)
    }

    // 게시글 조회
    fun getAllBoards(): List<BoardResponseDto> {
        return boardRepository.findAll().map { BoardResponseDto.from(it) }
    }

    // ID로 게시글 조회 ( + 조회수도 함께 증가)
    @Transactional
    fun getBoardById(id: Long): BoardResponseDto {
        val board = boardRepository.findById(id).orElseThrow { NoSuchElementException("게시글을 찾을 수 없습니다. ID: $id") }

        // 조회수 증가
        board.viewCount++

        return BoardResponseDto.from(board)
    }

    // 게시글 수정
    @Transactional
    fun updateBoard(id: Long, request: BoardUpdateRequestDto): BoardResponseDto {
        val board = boardRepository.findById(id).orElseThrow { NoSuchElementException("게시글을 찾을 수 없습니다. ID: $id") }

        // 필드 수정 (더티 체킹으로 자동업데이트)
        board.title = request.title
        board.content = request.content

        return BoardResponseDto.from(board)
    }

    // 게시글 삭제
    @Transactional
    fun deleteBoard(id: Long) {
        if(!boardRepository.existsById(id)) {
            throw NoSuchElementException("게시글을 찾을 수 없습니다. ID: $id")
        }

        boardRepository.deleteById(id)
    }
}