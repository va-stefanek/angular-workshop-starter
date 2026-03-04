import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { form, submit, required, minLength, FormField, FormRoot } from '@angular/forms/signals';
import { TaskService } from '../services/task';
import { Priority } from '../models/task.model';

@Component({
  selector: 'app-task-form',
  imports: [FormField, FormRoot, RouterLink],
  templateUrl: './task-form.html',
  styleUrl: './task-form.scss',
})
export class TaskForm {
  private taskService = inject(TaskService);
  private router = inject(Router);

  // Form model backed by a signal
  model = signal({
    title: '',
    description: '',
    priority: 'medium' as Priority,
  });

  // Create form with validation schema
  taskForm = form(this.model, (task) => {
    required(task.title);
    minLength(task.title, 3);
    required(task.description);
  });

  async onSubmit(): Promise<void> {
    const valid = await submit(this.taskForm);
    if (!valid) return;

    const value = this.model();
    this.taskService.addTask({
      ...value,
      completed: false,
      createdAt: new Date().toISOString(),
    }).subscribe(() => this.router.navigate(['/']));
  }
}
