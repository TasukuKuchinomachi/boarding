package com.travelboard.models

import kotlinx.serialization.Serializable

@Serializable
data class Project(
    val id: String,
    val name: String,
    val emoji: String,
    val dates: String
)

@Serializable
data class CreateProjectRequest(
    val name: String,
    val emoji: String,
    val dates: String
)

@Serializable
data class UpdateProjectRequest(
    val name: String? = null,
    val emoji: String? = null,
    val dates: String? = null
)
