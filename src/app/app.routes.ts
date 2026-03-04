import { Routes } from '@angular/router';
import { TaskList } from './task-list/task-list';

export const routes: Routes = [
  { path: '', component: TaskList },
  // New task route must come BEFORE :id to avoid matching "new" as an id
  { path: 'task/new', loadComponent: () => import('./task-form/task-form').then(m => m.TaskForm) },
  { path: 'task/:id', loadComponent: () => import('./task-detail/task-detail').then(m => m.TaskDetail) },
];
