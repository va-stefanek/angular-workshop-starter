import { Injectable, signal, computed } from '@angular/core';
import { Task } from '../models/task.model';

// Sample data — will be replaced with HTTP calls later
const INITIAL_TASKS: Task[] = [
  { id: 1, title: 'Set up project structure', description: 'Initialize Angular project', completed: true, priority: 'high', createdAt: '2025-01-15T10:00:00Z' },
  { id: 2, title: 'Design task list UI', description: 'Create responsive layout', completed: false, priority: 'high', createdAt: '2025-01-16T09:00:00Z' },
  { id: 3, title: 'Add form validation', description: 'Client-side validation', completed: false, priority: 'medium', createdAt: '2025-01-17T14:30:00Z' },
  { id: 4, title: 'Write unit tests', description: 'Add tests for services', completed: false, priority: 'medium', createdAt: '2025-01-18T11:00:00Z' },
  { id: 5, title: 'Update README', description: 'Document setup instructions', completed: true, priority: 'low', createdAt: '2025-01-19T08:00:00Z' },
];

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  // Central reactive state
  private tasksSignal = signal<Task[]>(INITIAL_TASKS);

  // Public read-only access
  tasks = this.tasksSignal.asReadonly();
  completedCount = computed(() => this.tasksSignal().filter(t => t.completed).length);

  // Find a single task by id
  getTask(id: number): Task | undefined {
    return this.tasksSignal().find(t => t.id === id);
  }

  toggleTask(id: number): void {
    this.tasksSignal.update(tasks =>
      tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t)
    );
  }

  deleteTask(id: number): void {
    this.tasksSignal.update(tasks => tasks.filter(t => t.id !== id));
  }

  addTask(task: Omit<Task, 'id' | 'createdAt'>): void {
    const newTask: Task = {
      ...task,
      id: Date.now(),
      createdAt: new Date().toISOString(),
    };
    this.tasksSignal.update(tasks => [...tasks, newTask]);
  }

  updateTask(id: number, changes: Partial<Task>): void {
    this.tasksSignal.update(tasks =>
      tasks.map(t => t.id === id ? { ...t, ...changes } : t)
    );
  }
}
