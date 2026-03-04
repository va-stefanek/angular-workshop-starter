import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Task } from '../models/task.model';

@Component({
  selector: 'app-task-item',
  imports: [RouterLink],
  templateUrl: './task-item.html',
  styleUrl: './task-item.scss',
})
export class TaskItem {
  task = input.required<Task>();
  toggled = output<number>();
  deleted = output<number>();
}
