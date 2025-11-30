import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Todo, SubTask } from '../../models/todo.model';

@Component({
  selector: 'app-todo-item',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './todo-item.html',
  styleUrls: ['./todo-item.scss']
})
export class TodoItemComponent {
  @Input() todo!: Todo;
  @Output() todoUpdated = new EventEmitter<Todo>();
  @Output() todoDeleted = new EventEmitter<number>();
  @Output() tagAdded = new EventEmitter<{todoId: number, tag: string}>();
  @Output() tagRemoved = new EventEmitter<{todoId: number, tag: string}>();
  @Output() subTaskAdded = new EventEmitter<{todoId: number, subTask: SubTask}>();
  @Output() subTaskUpdated = new EventEmitter<{todoId: number, subTaskId: number, completed: boolean}>();

  isExpanded = false;
  newTag = '';
  newSubTaskTitle = '';

  toggleCompletion() {
    this.todo.completed = !this.todo.completed;
    this.todoUpdated.emit(this.todo);
  }

  deleteTodo() {
    if (this.todo.id) {
      this.todoDeleted.emit(this.todo.id);
    }
  }

  toggleExpand() {
    this.isExpanded = !this.isExpanded;
  }

  addTag() {
    if (this.newTag.trim() && this.todo.id) {
      this.tagAdded.emit({
        todoId: this.todo.id,
        tag: this.newTag.trim()
      });
      this.newTag = '';
    }
  }

  removeTag(tag: string) {
    if (this.todo.id) {
      this.tagRemoved.emit({
        todoId: this.todo.id,
        tag: tag
      });
    }
  }

  addSubTask() {
    if (this.newSubTaskTitle.trim() && this.todo.id) {
      const subTask: SubTask = {
        title: this.newSubTaskTitle.trim(),
        completed: false
      };
      this.subTaskAdded.emit({
        todoId: this.todo.id,
        subTask: subTask
      });
      this.newSubTaskTitle = '';
    }
  }

  toggleSubTask(subTask: SubTask) {
    if (this.todo.id && subTask.id) {
      this.subTaskUpdated.emit({
        todoId: this.todo.id,
        subTaskId: subTask.id,
        completed: !subTask.completed
      });
    }
  }

  getCompletedSubTasksCount(): number {
    return this.todo.subTasks.filter(st => st.completed).length;
  }

  getSubTaskCompletionPercentage(): number {
    if (this.todo.subTasks.length === 0) return 0;
    return (this.getCompletedSubTasksCount() / this.todo.subTasks.length) * 100;
  }
}
