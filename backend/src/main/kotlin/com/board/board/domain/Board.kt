package com.board.board.domain

import jakarta.persistence.Column
import jakarta.persistence.Entity
import jakarta.persistence.GeneratedValue
import jakarta.persistence.GenerationType
import jakarta.persistence.Id
import jakarta.persistence.Table
import org.hibernate.annotations.CreationTimestamp
import org.hibernate.annotations.UpdateTimestamp
import java.time.LocalDateTime

@Entity
@Table(name = "board")
class Board(
    // 게시글 ID (Primary Key)
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    val id: Long? = null,

    // 게시글 제목
    @Column(nullable = false, columnDefinition = "TEXT")
    var title: String,

    // 게시글 내용
    @Column(nullable = false, columnDefinition = "TEXT")
    var content: String,

    // 작성자
    @Column(nullable = false, length = 50)
    var author: String,

    // 조회수
    @Column(nullable = false)
    var viewCount: Int = 0,

    // 생성시간
    @CreationTimestamp
    @Column(nullable = false, updatable = false)
    var createdAt: LocalDateTime = LocalDateTime.now(),

    // 수정시간
    @UpdateTimestamp
    @Column(nullable = false)
    var updatedAt: LocalDateTime = LocalDateTime.now()
) {}