import { Component, input, output } from '@angular/core';
import { Task } from '../models/task.model';

@Component({
  selector: 'app-task-item',
  imports: [],
  templateUrl: './task-item.html',
  styleUrl: './task-item.scss',
})
export class TaskItem {
  // Required input from parent
  task = input.required<Task>();

  // Events emitted to parent
  toggled = output<number>();
  deleted = output<number>();
}
