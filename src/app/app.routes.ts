import { Routes } from '@angular/router';
import { TaskList } from './task-list/task-list';

export const routes: Routes = [
  { path: '', component: TaskList },
  { path: 'task/new', loadComponent: () => import('./task-form/task-form').then(m => m.TaskForm) },
  { path: 'task/:id/edit', loadComponent: () => import('./task-edit/task-edit').then(m => m.TaskEdit) },
  { path: 'task/:id', loadComponent: () => import('./task-detail/task-detail').then(m => m.TaskDetail) },
];
