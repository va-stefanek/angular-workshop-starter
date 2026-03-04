import { Component, input, output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Task } from '../models/task.model';
import { PriorityLabelPipe } from '../pipes/priority-label-pipe';

@Component({
  selector: 'app-task-item',
  imports: [RouterLink, DatePipe, PriorityLabelPipe],
  templateUrl: './task-item.html',
  styleUrl: './task-item.scss',
})
export class TaskItem {
  task = input.required<Task>();
  toggled = output<number>();
  deleted = output<number>();
}
