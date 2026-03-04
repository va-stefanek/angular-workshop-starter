import { Component, computed, effect, signal } from '@angular/core';
import { Task } from '../models/task.model';

@Component({
  selector: 'app-task-list',
  imports: [],
  templateUrl: './task-list.html',
  styleUrl: './task-list.scss',
})
export class TaskList {
  // Reactive state with signals
  tasks = signal<Task[]>([
    { id: 1, title: 'Set up project structure', description: 'Initialize Angular project', completed: true, priority: 'high', createdAt: '2025-01-15T10:00:00Z' },
    { id: 2, title: 'Design task list UI', description: 'Create responsive layout', completed: false, priority: 'high', createdAt: '2025-01-16T09:00:00Z' },
    { id: 3, title: 'Add form validation', description: 'Client-side validation', completed: false, priority: 'medium', createdAt: '2025-01-17T14:30:00Z' },
    { id: 4, title: 'Write unit tests', description: 'Add tests for services', completed: false, priority: 'medium', createdAt: '2025-01-18T11:00:00Z' },
    { id: 5, title: 'Update README', description: 'Document setup instructions', completed: true, priority: 'low', createdAt: '2025-01-19T08:00:00Z' },
  ]);

  // Derived state — automatically updates when tasks change
  completedCount = computed(() => this.tasks().filter(t => t.completed).length);

  constructor() {
    // Side effect — logs whenever task count changes
    effect(() => {
      console.log(`Total tasks: ${this.tasks().length}, completed: ${this.completedCount()}`);
    });
  }

  // Toggle task completion status
  toggleTask(id: number): void {
    this.tasks.update(tasks =>
      tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t)
    );
  }
}
