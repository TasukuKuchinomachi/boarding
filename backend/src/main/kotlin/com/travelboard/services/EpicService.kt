package com.travelboard.services

import com.travelboard.models.CreateEpicRequest
import com.travelboard.models.Epic
import com.travelboard.models.UpdateEpicRequest
import java.util.UUID
import java.util.concurrent.ConcurrentHashMap

class EpicService {
    private val epics = ConcurrentHashMap<String, Epic>()

    init {
        val epicsData = listOf(
            Epic(id = "epic-1", projectId = "proj-1", name = "渡航手配", color = "#6366f1"),
            Epic(id = "epic-2", projectId = "proj-1", name = "Day1 – 到着", color = "#10b981"),
            Epic(id = "epic-3", projectId = "proj-1", name = "Day2 – 観光", color = "#f59e0b"),
            Epic(id = "epic-4", projectId = "proj-2", name = "フライト", color = "#ef4444"),
            Epic(id = "epic-5", projectId = "proj-2", name = "ホテル", color = "#8b5cf6")
        )
        epicsData.forEach { epics[it.id] = it }
    }

    fun getAllForProject(projectId: String): List<Epic> =
        epics.values.filter { it.projectId == projectId }.sortedBy { it.name }

    fun getById(id: String): Epic? = epics[id]

    fun create(projectId: String, request: CreateEpicRequest): Epic {
        val epic = Epic(
            id = UUID.randomUUID().toString(),
            projectId = projectId,
            name = request.name,
            color = request.color
        )
        epics[epic.id] = epic
        return epic
    }

    fun update(projectId: String, epicId: String, request: UpdateEpicRequest): Epic? {
        val epic = epics[epicId] ?: return null
        if (epic.projectId != projectId) return null
        val updated = epic.copy(
            name = request.name ?: epic.name,
            color = request.color ?: epic.color
        )
        epics[epicId] = updated
        return updated
    }

    fun delete(projectId: String, epicId: String): Boolean {
        val epic = epics[epicId] ?: return false
        if (epic.projectId != projectId) return false
        return epics.remove(epicId) != null
    }

    fun deleteAllForProject(projectId: String) {
        epics.values.filter { it.projectId == projectId }.forEach { epics.remove(it.id) }
    }
}
