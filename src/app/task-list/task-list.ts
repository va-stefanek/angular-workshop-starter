import { Component, computed, inject } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { TaskItem } from '../task-item/task-item';
import { TaskService } from '../services/task';
import { Task } from '../models/task.model';

@Component({
  selector: 'app-task-list',
  imports: [TaskItem],
  templateUrl: './task-list.html',
  styleUrl: './task-list.scss',
})
export class TaskList {
  private taskService = inject(TaskService);

  // Reactive resource — automatically fetches tasks
  tasksResource = rxResource<Task[], void>({
    stream: () => this.taskService.getTasks(),
  });

  tasks = computed(() => this.tasksResource.value() ?? []);
  completedCount = computed(() => this.tasks().filter(t => t.completed).length);
  loading = computed(() => this.tasksResource.isLoading());

  toggleTask(id: number): void {
    const task = this.tasks().find(t => t.id === id);
    if (!task) return;
    this.taskService.toggleTask(task).subscribe(() => this.tasksResource.reload());
  }

  deleteTask(id: number): void {
    this.taskService.deleteTask(id).subscribe(() => this.tasksResource.reload());
  }
}
