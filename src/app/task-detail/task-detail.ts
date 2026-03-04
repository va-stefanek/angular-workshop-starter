import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { rxResource } from '@angular/core/rxjs-interop';
import { TaskService } from '../services/task';
import { Task } from '../models/task.model';

@Component({
  selector: 'app-task-detail',
  imports: [RouterLink],
  templateUrl: './task-detail.html',
  styleUrl: './task-detail.scss',
})
export class TaskDetail {
  id = input.required<string>();

  private taskService = inject(TaskService);

  // Fetch task whenever id changes
  taskResource = rxResource<Task, { id: number }>({
    params: () => ({ id: Number(this.id()) }),
    stream: ({ params }) => this.taskService.getTask(params.id),
  });

  task = computed(() => this.taskResource.value() ?? null);
  loading = computed(() => this.taskResource.isLoading());
}
