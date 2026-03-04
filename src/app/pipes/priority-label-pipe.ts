import { Pipe, PipeTransform } from '@angular/core';
import { Priority } from '../models/task.model';

// Maps priority values to human-friendly labels
const LABELS: Record<Priority, string> = {
  low: 'Low Priority',
  medium: 'Medium Priority',
  high: 'High Priority',
};

@Pipe({
  name: 'priorityLabel',
})
export class PriorityLabelPipe implements PipeTransform {
  transform(value: Priority): string {
    return LABELS[value] ?? value;
  }
}
