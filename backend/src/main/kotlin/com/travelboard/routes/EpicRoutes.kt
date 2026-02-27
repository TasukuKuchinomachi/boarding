package com.travelboard.routes

import com.travelboard.models.CreateEpicRequest
import com.travelboard.models.UpdateEpicRequest
import com.travelboard.services.EpicService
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
@Resource("/projects/{projectId}/epics")
data class EpicsResource(val projectId: String)

@Serializable
@Resource("/projects/{projectId}/epics/{epicId}")
data class EpicResource(val projectId: String, val epicId: String)

fun Route.configureEpicRoutes(epicService: EpicService) {
    get<EpicsResource> { params ->
        call.respond(epicService.getAllForProject(params.projectId))
    }

    post<EpicsResource> { params ->
        val request = call.receive<CreateEpicRequest>()
        val epic = epicService.create(params.projectId, request)
        call.respond(HttpStatusCode.Created, epic)
    }

    put<EpicResource> { params ->
        val request = call.receive<UpdateEpicRequest>()
        val updated = epicService.update(params.projectId, params.epicId, request)
        if (updated != null) {
            call.respond(updated)
        } else {
            call.respond(HttpStatusCode.NotFound)
        }
    }

    delete<EpicResource> { params ->
        val deleted = epicService.delete(params.projectId, params.epicId)
        if (deleted) call.respond(HttpStatusCode.NoContent)
        else call.respond(HttpStatusCode.NotFound)
    }
}
