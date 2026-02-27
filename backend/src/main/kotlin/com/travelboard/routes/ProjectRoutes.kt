package com.travelboard.routes

import com.travelboard.models.CreateProjectRequest
import com.travelboard.models.UpdateProjectRequest
import com.travelboard.services.ProjectService
import io.ktor.http.*
import io.ktor.resources.*
import io.ktor.server.request.*
import io.ktor.server.resources.delete
import io.ktor.server.resources.get
import io.ktor.server.resources.post
import io.ktor.server.resources.put
import io.ktor.server.response.*
import io.ktor.server.routing.Route
import kotlinx.serialization.Serializable

@Serializable
@Resource("/projects")
class ProjectsResource

@Serializable
@Resource("/projects/{projectId}")
data class ProjectResource(val projectId: String)

fun Route.configureProjectRoutes(projectService: ProjectService) {
    get<ProjectsResource> { _ ->
        call.respond(projectService.getAll())
    }

    post<ProjectsResource> { _ ->
        val request = call.receive<CreateProjectRequest>()
        val project = projectService.create(request)
        call.respond(HttpStatusCode.Created, project)
    }

    get<ProjectResource> { params ->
        val project = projectService.getById(params.projectId)
        if (project != null) {
            call.respond(project)
        } else {
            call.respond(HttpStatusCode.NotFound)
        }
    }

    put<ProjectResource> { params ->
        val request = call.receive<UpdateProjectRequest>()
        val project = projectService.update(params.projectId, request)
        if (project != null) {
            call.respond(project)
        } else {
            call.respond(HttpStatusCode.NotFound)
        }
    }

    delete<ProjectResource> { params ->
        val deleted = projectService.delete(params.projectId)
        if (deleted) call.respond(HttpStatusCode.NoContent)
        else call.respond(HttpStatusCode.NotFound)
    }
}
