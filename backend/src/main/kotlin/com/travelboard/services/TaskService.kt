package com.travelboard.services

import com.travelboard.models.CreateTaskRequest
import com.travelboard.models.Task
import com.travelboard.models.TaskStatus
import com.travelboard.models.UpdateTaskRequest
import java.util.UUID
import java.util.concurrent.ConcurrentHashMap

class TaskService {
    private val tasks = ConcurrentHashMap<String, Task>()

    init {
        val tasksData = listOf(
            Task(id = "task-1", epicId = "epic-1", projectId = "proj-1", title = "航空券を予約する", description = "羽田 → パリ CDG", status = TaskStatus.BOOKED),
            Task(id = "task-2", epicId = "epic-1", projectId = "proj-1", title = "ホテルを予約する", description = "パリ市内 3 泊", status = TaskStatus.BOOKED),
            Task(id = "task-3", epicId = "epic-1", projectId = "proj-1", title = "旅行保険に加入する", description = "クレジットカード付帯保険を確認", status = TaskStatus.TODO),
            Task(id = "task-4", epicId = "epic-2", projectId = "proj-1", title = "空港から市内への移動を調べる", description = "RER B 線が最安", status = TaskStatus.DONE),
            Task(id = "task-5", epicId = "epic-2", projectId = "proj-1", title = "チェックイン手続き", description = "ホテルに荷物を預ける", status = TaskStatus.TODO),
            Task(id = "task-6", epicId = "epic-3", projectId = "proj-1", title = "エッフェル塔チケットを購入", description = "公式サイトで事前購入推奨", status = TaskStatus.TODO),
            Task(id = "task-7", epicId = "epic-4", projectId = "proj-2", title = "成田 → 羽田 移動", description = "リムジンバス", status = TaskStatus.TODO),
            Task(id = "task-8", epicId = "epic-5", projectId = "proj-2", title = "新宿ホテル予約", description = "JR 新宿駅近辺", status = TaskStatus.BOOKED)
        )
        tasksData.forEach { tasks[it.id] = it }
    }

    fun getAllForProject(projectId: String, status: String?, epicId: String?): List<Task> {
        return tasks.values
            .filter { it.projectId == projectId }
            .filter { task -> status == null || task.status.name == status }
            .filter { task -> epicId == null || task.epicId == epicId }
            .sortedBy { it.title }
    }

    fun getById(id: String): Task? = tasks[id]

    fun create(projectId: String, request: CreateTaskRequest): Task {
        val task = Task(
            id = UUID.randomUUID().toString(),
            epicId = request.epicId,
            projectId = projectId,
            title = request.title,
            description = request.description,
            status = TaskStatus.TODO
        )
        tasks[task.id] = task
        return task
    }

    fun update(projectId: String, taskId: String, request: UpdateTaskRequest): Task? {
        val task = tasks[taskId] ?: return null
        if (task.projectId != projectId) return null
        val updated = task.copy(
            title = request.title ?: task.title,
            description = request.description ?: task.description,
            status = request.status ?: task.status
        )
        tasks[taskId] = updated
        return updated
    }

    fun delete(projectId: String, taskId: String): Boolean {
        val task = tasks[taskId] ?: return false
        if (task.projectId != projectId) return false
        return tasks.remove(taskId) != null
    }

    fun deleteAllForProject(projectId: String) {
        tasks.values.filter { it.projectId == projectId }.forEach { tasks.remove(it.id) }
    }
}
