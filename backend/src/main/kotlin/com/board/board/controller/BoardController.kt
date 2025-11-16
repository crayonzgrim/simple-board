package com.board.board.controller

import com.board.board.dto.BoardCreateRequestDto
import com.board.board.dto.BoardResponseDto
import com.board.board.dto.BoardUpdateRequestDto
import com.board.board.service.BoardService
import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.CrossOrigin
import org.springframework.web.bind.annotation.DeleteMapping
import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.PathVariable
import org.springframework.web.bind.annotation.PostMapping
import org.springframework.web.bind.annotation.PutMapping
import org.springframework.web.bind.annotation.RequestBody
import org.springframework.web.bind.annotation.RequestMapping
import org.springframework.web.bind.annotation.RestController

@RestController
@RequestMapping("/api/v1/boards")
@CrossOrigin(origins = ["http://localhost:3000"])
class BoardController(
    // 의존성 주입 ( 이를 통해서 Spring이 자동으로 BoardService를 주입 )
    private val boardService: BoardService
) {

    /**
     * 전체 게시글 조회
     *
     * GET /api/v1/boards
     *
     * @GetMapping : HTTP GET요청 처리
     * @return 게시글 목록
     **/
    @GetMapping
    fun getAllBoards(): ResponseEntity<List<BoardResponseDto>> {
        val boards = boardService.getAllBoards()
        return ResponseEntity.ok(boards)
    }

    /**
     * ID로 단건 조회
     *
     * GET /api/v1/boards/{id}
     *
     * @PathVariable: URL 경로에서 값을 추출
     *
     * @param id 조회할 게시글 ID
     * @return 조회된 게시글 정보
     **/
    @GetMapping("/{id}")
    fun getBoardById(@PathVariable id: Long): ResponseEntity<BoardResponseDto> {
        val board = boardService.getBoardById(id)
        return ResponseEntity.ok(board)
    }

    /**
     * 게시글 생성
     *
     * POST /api/v1/boards
     *
     * @PostMapping : HTTP POST 요청 처리
     * @RequestBody : HTTP 요청 본문(JSON)을 객체로 변환
     *
     * 클라이언트가 보낸 JSON -> BoardCreateRequestDto 객체
     *
     * @param request 생성할 게시글 정보
     * @return 생성된 게시글 정보 (201 created)
     **/
    @PostMapping
    fun createBoard(@RequestBody request: BoardCreateRequestDto): ResponseEntity<BoardResponseDto> {
        val createdBoard = boardService.createBoard(request)
        return ResponseEntity.status(HttpStatus.CREATED).body(createdBoard)
    }

    /**
     * 게시글 수정
     *
     * PUT /api/v1/boards/{id}
     *
     * @PutMapping: HTTP PUT 요청 처리
     * @PathVariable: URL에서 ID추출
     * @RequestBody: JSON을 객체로 변환
     *
     * @param id 수정할 게시글 ID
     * @param request 수정할 내용
     * @return 수정된 게시글 정보
     **/
    @PutMapping("/{id}")
    fun updateBoard(
        @PathVariable id: Long,
        @RequestBody request: BoardUpdateRequestDto
    ): ResponseEntity<BoardResponseDto> {
        val updatedBoard = boardService.updateBoard(id, request)
        return ResponseEntity.ok(updatedBoard)
    }

    /**
     * 게시글 삭제
     *
     * DELETE /api/v1/boards/{id}
     *
     * @DeleteMapping: HTTP DELETE 요청 처리
     *
     * @param id 삭제할 게시글 ID
     * @return 204 No Content (내용 없이 성공만 표시)
     **/
    @DeleteMapping("/{id}")
    fun deleteBoard(@PathVariable id: Long): ResponseEntity<Void> {
        boardService.deleteBoard(id)
        return ResponseEntity.noContent().build()
    }
}