package com.travelboard

import com.travelboard.plugins.configureCORS
import com.travelboard.plugins.configureRouting
import com.travelboard.plugins.configureSerialization
import com.travelboard.plugins.configureStatusPages
import io.ktor.server.application.*
import io.ktor.server.engine.*
import io.ktor.server.netty.*

fun main() {
    embeddedServer(Netty, port = 8080, host = "0.0.0.0", module = Application::module)
        .start(wait = true)
}

fun Application.module() {
    configureSerialization()
    configureCORS()
    configureStatusPages()
    configureRouting()
}
