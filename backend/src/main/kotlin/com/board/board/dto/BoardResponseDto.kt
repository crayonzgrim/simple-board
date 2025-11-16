package com.board.board.dto

import com.board.board.domain.Board
import java.time.LocalDateTime

data class BoardResponseDto(
    val id: Long,
    val title: String,
    val content: String,
    val author: String,
    val viewCount: Int,
    val createdAt: LocalDateTime,
    val updatedAt: LocalDateTime,
) {

    companion object {

        fun from(board: Board): BoardResponseDto {
            return BoardResponseDto(
                id = board.id!!,
                title = board.title,
                content = board.content,
                author = board.author,
                viewCount = board.viewCount,
                createdAt = board.createdAt,
                updatedAt = board.updatedAt,
            )
        }
    }
}
