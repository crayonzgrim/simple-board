package com.board.board.dto

import com.board.board.domain.Board

data class BoardCreateRequestDto(
    val title: String,
    val content: String,
    val author: String
) {

    fun toEntity(): Board {
        return Board(
            title = this.title,
            content = this.content,
            author = this.author,
        )
    }
}
