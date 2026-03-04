import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TaskService } from '../services/task';

@Component({
  selector: 'app-task-detail',
  imports: [RouterLink],
  templateUrl: './task-detail.html',
  styleUrl: './task-detail.scss',
})
export class TaskDetail {
  // Bound from route param via withComponentInputBinding()
  id = input.required<string>();

  private taskService = inject(TaskService);

  // Derive the task from the id input signal
  task = computed(() => this.taskService.getTask(Number(this.id())));
}
