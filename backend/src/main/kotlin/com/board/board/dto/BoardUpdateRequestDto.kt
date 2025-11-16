package com.board.board.dto

// 게시글 수정 요청 DTO
data class BoardUpdateRequestDto(
    val title: String,
    val content: String
)
