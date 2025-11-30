import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Todo, SubTask } from '../models/todo.model';

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  private apiUrl = 'http://localhost:8080/api/todos';

  constructor(private http: HttpClient) {}

  // Méthodes de base
  getAllTodos(): Observable<Todo[]> {
    return this.http.get<Todo[]>(this.apiUrl);
  }

  getTodoById(id: number): Observable<Todo> {
    return this.http.get<Todo>(`${this.apiUrl}/${id}`);
  }

  createTodo(todo: Todo): Observable<Todo> {
    return this.http.post<Todo>(this.apiUrl, todo);
  }

  updateTodo(id: number, todo: Todo): Observable<Todo> {
    return this.http.put<Todo>(`${this.apiUrl}/${id}`, todo);
  }

  deleteTodo(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  // Gestion des tags
  addTag(todoId: number, tag: string): Observable<Todo> {
    return this.http.post<Todo>(`${this.apiUrl}/${todoId}/tags`, { tag });
  }

  removeTag(todoId: number, tag: string): Observable<Todo> {
    return this.http.delete<Todo>(`${this.apiUrl}/${todoId}/tags/${tag}`);
  }

  // Gestion des sous-tâches
  addSubTask(todoId: number, subTask: SubTask): Observable<Todo> {
    return this.http.post<Todo>(`${this.apiUrl}/${todoId}/subtasks`, subTask);
  }

  updateSubTaskStatus(todoId: number, subTaskId: number, completed: boolean): Observable<Todo> {
    return this.http.put<Todo>(`${this.apiUrl}/${todoId}/subtasks/${subTaskId}`, null, {
      params: new HttpParams().set('completed', completed.toString())
    });
  }

  removeSubTask(todoId: number, subTaskId: number): Observable<Todo> {
    return this.http.delete<Todo>(`${this.apiUrl}/${todoId}/subtasks/${subTaskId}`);
  }

  // Filtres et recherche
  getTodosByTag(tag: string): Observable<Todo[]> {
    return this.http.get<Todo[]>(`${this.apiUrl}/search/tag`, {
      params: new HttpParams().set('tag', tag)
    });
  }

  getTodosByTags(tags: string[]): Observable<Todo[]> {
    return this.http.get<Todo[]>(`${this.apiUrl}/search/tags`, {
      params: { tags: tags.join(',') }
    });
  }

  getTodosByCompletion(completed: boolean): Observable<Todo[]> {
    return this.http.get<Todo[]>(`${this.apiUrl}/filter/completed`, {
      params: new HttpParams().set('completed', completed.toString())
    });
  }

  searchTodosByTitle(title: string): Observable<Todo[]> {
    return this.http.get<Todo[]>(`${this.apiUrl}/search/title`, {
      params: new HttpParams().set('title', title)
    });
  }

  getAllTags(): Observable<string[]> {
    return this.http.get<string[]>(`${this.apiUrl}/tags`);
  }
}
