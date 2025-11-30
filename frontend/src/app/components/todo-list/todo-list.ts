import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Todo, SubTask } from '../../models/todo.model';
import { TodoService } from '../../services/todo.service';
import { AddTodoComponent } from '../add-todo/add-todo';
import { TodoItemComponent } from '../todo-item/todo-item';

@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [CommonModule, FormsModule, AddTodoComponent, TodoItemComponent],
  templateUrl: './todo-list.html',
  styleUrls: ['./todo-list.scss']
})
export class TodoListComponent implements OnInit {
  todos: Todo[] = [];
  filteredTodos: Todo[] = [];
  allTags: string[] = [];

  // Filtres
  selectedTags: string[] = [];
  searchTerm = '';
  showCompleted = true;
  showPending = true;
  isLoading = true;

  constructor(private todoService: TodoService) {}

  ngOnInit() {
    this.loadTodos();
  }

  loadTodos() {
    this.isLoading = true;
    this.todoService.getAllTodos().subscribe({
      next: (todos) => {
        this.todos = todos;
        this.applyFilters();
        this.loadAllTags();
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Erreur lors du chargement:', error);
        this.isLoading = false;
      }
    });
  }

  loadAllTags() {
    this.todoService.getAllTags().subscribe({
      next: (tags) => this.allTags = tags,
      error: (error) => console.error('Erreur lors du chargement des tags:', error)
    });
  }

  // Gestion des todos
  onTodoAdded(todo: Todo) {
    this.todoService.createTodo(todo).subscribe({
      next: (newTodo) => {
        this.todos.push(newTodo);
        this.applyFilters();
        this.loadAllTags();
      },
      error: (error) => console.error('Erreur lors de l\'ajout:', error)
    });
  }

  onTodoUpdated(updatedTodo: Todo) {
    if (updatedTodo.id) {
      this.todoService.updateTodo(updatedTodo.id, updatedTodo).subscribe({
        next: () => this.applyFilters(),
        error: (error) => console.error('Erreur lors de la mise à jour:', error)
      });
    }
  }

  onTodoDeleted(todoId: number) {
    this.todoService.deleteTodo(todoId).subscribe({
      next: () => {
        this.todos = this.todos.filter(t => t.id !== todoId);
        this.applyFilters();
        this.loadAllTags();
      },
      error: (error) => console.error('Erreur lors de la suppression:', error)
    });
  }

  // Gestion des tags
  onTagAdded(event: {todoId: number, tag: string}) {
    this.todoService.addTag(event.todoId, event.tag).subscribe({
      next: (updatedTodo) => {
        this.updateTodoInList(updatedTodo);
        this.loadAllTags();
      },
      error: (error) => console.error('Erreur lors de l\'ajout du tag:', error)
    });
  }

  onTagRemoved(event: {todoId: number, tag: string}) {
    this.todoService.removeTag(event.todoId, event.tag).subscribe({
      next: (updatedTodo) => {
        this.updateTodoInList(updatedTodo);
        this.loadAllTags();
      },
      error: (error) => console.error('Erreur lors de la suppression du tag:', error)
    });
  }

  // Gestion des sous-tâches
  onSubTaskAdded(event: {todoId: number, subTask: SubTask}) {
    this.todoService.addSubTask(event.todoId, event.subTask).subscribe({
      next: (updatedTodo) => {
        this.updateTodoInList(updatedTodo);
      },
      error: (error) => console.error('Erreur lors de l\'ajout de la sous-tâche:', error)
    });
  }

  onSubTaskUpdated(event: {todoId: number, subTaskId: number, completed: boolean}) {
    this.todoService.updateSubTaskStatus(event.todoId, event.subTaskId, event.completed).subscribe({
      next: (updatedTodo) => {
        this.updateTodoInList(updatedTodo);
      },
      error: (error) => console.error('Erreur lors de la mise à jour de la sous-tâche:', error)
    });
  }

  private updateTodoInList(updatedTodo: Todo) {
    const index = this.todos.findIndex(t => t.id === updatedTodo.id);
    if (index !== -1) {
      this.todos[index] = updatedTodo;
      this.applyFilters();
    }
  }

  // Filtres
  applyFilters() {
    this.filteredTodos = this.todos.filter(todo => {
      // Filtre par statut
      const statusMatch = (todo.completed && this.showCompleted) || (!todo.completed && this.showPending);

      // Filtre par tags
      const tagsMatch = this.selectedTags.length === 0 ||
        this.selectedTags.some(tag => todo.tags.includes(tag));

      // Filtre par recherche
      const searchMatch = !this.searchTerm ||
        todo.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        todo.description.toLowerCase().includes(this.searchTerm.toLowerCase());

      return statusMatch && tagsMatch && searchMatch;
    });
  }

  toggleTagFilter(tag: string) {
    const index = this.selectedTags.indexOf(tag);
    if (index > -1) {
      this.selectedTags.splice(index, 1);
    } else {
      this.selectedTags.push(tag);
    }
    this.applyFilters();
  }

  clearFilters() {
    this.selectedTags = [];
    this.searchTerm = '';
    this.showCompleted = true;
    this.showPending = true;
    this.applyFilters();
  }

  getStats() {
    const total = this.todos.length;
    const completed = this.todos.filter(t => t.completed).length;
    const pending = total - completed;
    const withSubtasks = this.todos.filter(t => t.subTasks.length > 0).length;

    return { total, completed, pending, withSubtasks };
  }
}
