package com.travelboard.plugins

import com.travelboard.routes.configureEpicRoutes
import com.travelboard.routes.configureProjectRoutes
import com.travelboard.routes.configureTaskRoutes
import com.travelboard.services.EpicService
import com.travelboard.services.ProjectService
import com.travelboard.services.TaskService
import io.ktor.http.*
import io.ktor.server.application.*
import io.ktor.server.resources.*
import io.ktor.server.response.*
import io.ktor.server.routing.*

fun Application.configureRouting() {
    install(Resources)

    val projectService = ProjectService()
    val epicService = EpicService()
    val taskService = TaskService()

    routing {
        get("/api.json") {
            val spec = Application::class.java.getResourceAsStream("/openapi/api.json")
                ?.bufferedReader()
                ?.readText()
                ?: throw IllegalStateException("OpenAPI spec not found")
            call.respondText(spec, ContentType.Application.Json)
        }

        get("/health") {
            call.respond(mapOf("status" to "ok"))
        }

        configureProjectRoutes(projectService)
        configureEpicRoutes(epicService)
        configureTaskRoutes(taskService)
    }
}
