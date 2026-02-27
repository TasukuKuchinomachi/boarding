package com.travelboard.routes

import com.travelboard.models.CreateTaskRequest
import com.travelboard.models.UpdateTaskRequest
import com.travelboard.services.TaskService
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
@Resource("/projects/{projectId}/tasks")
data class TasksResource(
    val projectId: String,
    val status: String? = null,
    val epicId: String? = null
)

@Serializable
@Resource("/projects/{projectId}/tasks/{taskId}")
data class TaskResource(val projectId: String, val taskId: String)

fun Route.configureTaskRoutes(taskService: TaskService) {
    get<TasksResource> { params ->
        val tasks = taskService.getAllForProject(params.projectId, params.status, params.epicId)
        call.respond(tasks)
    }

    post<TasksResource> { params ->
        val request = call.receive<CreateTaskRequest>()
        val task = taskService.create(params.projectId, request)
        call.respond(HttpStatusCode.Created, task)
    }

    put<TaskResource> { params ->
        val request = call.receive<UpdateTaskRequest>()
        val updated = taskService.update(params.projectId, params.taskId, request)
        if (updated != null) {
            call.respond(updated)
        } else {
            call.respond(HttpStatusCode.NotFound)
        }
    }

    delete<TaskResource> { params ->
        val deleted = taskService.delete(params.projectId, params.taskId)
        if (deleted) call.respond(HttpStatusCode.NoContent)
        else call.respond(HttpStatusCode.NotFound)
    }
}
