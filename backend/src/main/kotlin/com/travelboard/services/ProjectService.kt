package com.travelboard.services

import com.travelboard.models.CreateProjectRequest
import com.travelboard.models.Project
import com.travelboard.models.UpdateProjectRequest
import java.util.UUID
import java.util.concurrent.ConcurrentHashMap

class ProjectService {
    private val projects = ConcurrentHashMap<String, Project>()

    init {
        val p1 = Project(id = "proj-1", name = "Europe Trip 2026", emoji = "✈️", dates = "2026-07-01 ~ 2026-07-14")
        val p2 = Project(id = "proj-2", name = "Tokyo Adventure", emoji = "🗼", dates = "2026-10-10 ~ 2026-10-20")
        projects[p1.id] = p1
        projects[p2.id] = p2
    }

    fun getAll(): List<Project> = projects.values.sortedBy { it.name }

    fun getById(id: String): Project? = projects[id]

    fun create(request: CreateProjectRequest): Project {
        val project = Project(
            id = UUID.randomUUID().toString(),
            name = request.name,
            emoji = request.emoji,
            dates = request.dates
        )
        projects[project.id] = project
        return project
    }

    fun update(id: String, request: UpdateProjectRequest): Project? {
        val project = projects[id] ?: return null
        val updated = project.copy(
            name = request.name ?: project.name,
            emoji = request.emoji ?: project.emoji,
            dates = request.dates ?: project.dates
        )
        projects[id] = updated
        return updated
    }

    fun delete(id: String): Boolean = projects.remove(id) != null
}
