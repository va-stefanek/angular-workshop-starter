import { Routes } from '@angular/router';
import { TaskList } from './task-list/task-list';

export const routes: Routes = [
  { path: '', component: TaskList },
  // Lazy-loaded detail route — binds :id to component input
  { path: 'task/:id', loadComponent: () => import('./task-detail/task-detail').then(m => m.TaskDetail) },
];
