package com.travelboard.models

import kotlinx.serialization.Serializable

@Serializable
data class Epic(
    val id: String,
    val projectId: String,
    val name: String,
    val color: String
)

@Serializable
data class CreateEpicRequest(
    val name: String,
    val color: String
)

@Serializable
data class UpdateEpicRequest(
    val name: String? = null,
    val color: String? = null
)
