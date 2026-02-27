package com.travelboard.models

import kotlinx.serialization.Serializable

@Serializable
enum class TaskStatus { TODO, BOOKED, DONE }

@Serializable
data class Task(
    val id: String,
    val epicId: String,
    val projectId: String,
    val title: String,
    val description: String,
    val status: TaskStatus
)

@Serializable
data class CreateTaskRequest(
    val epicId: String,
    val title: String,
    val description: String
)

@Serializable
data class UpdateTaskRequest(
    val title: String? = null,
    val description: String? = null,
    val status: TaskStatus? = null
)
