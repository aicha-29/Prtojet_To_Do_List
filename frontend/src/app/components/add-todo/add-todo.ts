import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Todo } from '../../models/todo.model';

@Component({
  selector: 'app-add-todo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-todo.html',
  styleUrls: ['./add-todo.scss']
})
export class AddTodoComponent {
  @Output() todoAdded = new EventEmitter<Todo>();

  newTodoTitle = '';
  newTodoDescription = '';
  newTags: string[] = [];
  currentTag = '';

  addTodo() {
    if (this.newTodoTitle.trim()) {
      const todo: Todo = {
        title: this.newTodoTitle.trim(),
        description: this.newTodoDescription.trim(),
        completed: false,
        tags: [...this.newTags],
        subTasks: []
      };

      this.todoAdded.emit(todo);
      this.resetForm();
    }
  }

  addTag() {
    const trimmedTag = this.currentTag.trim();
    if (trimmedTag && !this.newTags.includes(trimmedTag)) {
      this.newTags.push(trimmedTag);
      this.currentTag = '';
    }
  }

  removeTag(tag: string) {
    this.newTags = this.newTags.filter(t => t !== tag);
  }

  private resetForm() {
    this.newTodoTitle = '';
    this.newTodoDescription = '';
    this.newTags = [];
    this.currentTag = '';
  }
}
