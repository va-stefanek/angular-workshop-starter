import { Component, inject } from '@angular/core';
import { TaskItem } from '../task-item/task-item';
import { TaskService } from '../services/task';

@Component({
  selector: 'app-task-list',
  imports: [TaskItem],
  templateUrl: './task-list.html',
  styleUrl: './task-list.scss',
})
export class TaskList {
  // Inject service instead of managing state locally
  private taskService = inject(TaskService);

  tasks = this.taskService.tasks;
  completedCount = this.taskService.completedCount;
  loading = false;

  toggleTask(id: number): void {
    this.taskService.toggleTask(id);
  }

  deleteTask(id: number): void {
    this.taskService.deleteTask(id);
  }
}
