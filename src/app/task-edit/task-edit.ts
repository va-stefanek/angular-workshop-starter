import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { rxResource } from '@angular/core/rxjs-interop';
import { form, submit, required, minLength, FormField, FormRoot } from '@angular/forms/signals';
import { TaskService } from '../services/task';
import { Priority } from '../models/task.model';

@Component({
  selector: 'app-task-edit',
  imports: [FormField, FormRoot, RouterLink],
  templateUrl: './task-edit.html',
  styleUrl: './task-edit.scss',
})
export class TaskEdit {
  id = input.required<string>();

  private taskService = inject(TaskService);
  private router = inject(Router);

  // Load existing task data
  taskResource = rxResource({
    params: () => ({ id: Number(this.id()) }),
    stream: ({ params }) => this.taskService.getTask(params.id),
  });

  // Form model — populated when task loads
  model = signal({
    title: '',
    description: '',
    priority: 'medium' as Priority,
    completed: false,
  });

  taskForm = form(this.model, (task) => {
    required(task.title);
    minLength(task.title, 3);
    required(task.description);
  });

  loading = computed(() => this.taskResource.isLoading());

  constructor() {
    // Populate form when task data loads
    effect(() => {
      const task = this.taskResource.value();
      if (task) {
        this.model.set({
          title: task.title,
          description: task.description,
          priority: task.priority,
          completed: task.completed,
        });
      }
    });
  }

  async onSubmit(): Promise<void> {
    const valid = await submit(this.taskForm);
    if (!valid) return;

    const value = this.model();
    this.taskService.updateTask(Number(this.id()), {
      ...value,
      id: Number(this.id()),
      createdAt: this.taskResource.value()!.createdAt,
    }).subscribe(() => this.router.navigate(['/task', this.id()]));
  }
}
