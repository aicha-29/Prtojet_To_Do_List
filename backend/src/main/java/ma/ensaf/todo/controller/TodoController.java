package ma.ensaf.todo.controller;

import ma.ensaf.todo.entity.SubTask;
import ma.ensaf.todo.entity.Todo;
import ma.ensaf.todo.service.TodoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/todos")
@CrossOrigin(origins = "http://localhost:4200")
public class TodoController {

    @Autowired
    private TodoService todoService;

    // Endpoints existants
    @GetMapping
    public List<Todo> getAllTodos() {
        return todoService.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Todo> getTodoById(@PathVariable Long id) {
        Optional<Todo> todo = todoService.findById(id);
        return todo.map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public Todo createTodo(@RequestBody Todo todo) {
        return todoService.save(todo);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Todo> updateTodo(@PathVariable Long id, @RequestBody Todo todoDetails) {
        Optional<Todo> todo = todoService.findById(id);
        if (todo.isPresent()) {
            Todo existingTodo = todo.get();
            existingTodo.setTitle(todoDetails.getTitle());
            existingTodo.setDescription(todoDetails.getDescription());
            existingTodo.setCompleted(todoDetails.isCompleted());
            return ResponseEntity.ok(todoService.save(existingTodo));
        }
        return ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTodo(@PathVariable Long id) {
        todoService.deleteById(id);
        return ResponseEntity.ok().build();
    }

    // NOUVEAUX ENDPOINTS POUR LES FONCTIONNALITÉS AVANCÉES

    // Gestion des tags
    @PostMapping("/{id}/tags")
    public ResponseEntity<Todo> addTag(@PathVariable Long id, @RequestBody Map<String, String> request) {
        String tag = request.get("tag");
        if (tag == null || tag.trim().isEmpty()) {
            return ResponseEntity.badRequest().build();
        }
        try {
            Todo updatedTodo = todoService.addTagToTodo(id, tag.trim());
            return ResponseEntity.ok(updatedTodo);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}/tags/{tag}")
    public ResponseEntity<Todo> removeTag(@PathVariable Long id, @PathVariable String tag) {
        try {
            Todo updatedTodo = todoService.removeTagFromTodo(id, tag);
            return ResponseEntity.ok(updatedTodo);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    // Gestion des sous-tâches
    @PostMapping("/{id}/subtasks")
    public ResponseEntity<Todo> addSubTask(@PathVariable Long id, @RequestBody SubTask subTask) {
        try {
            Todo updatedTodo = todoService.addSubTaskToTodo(id, subTask);
            return ResponseEntity.ok(updatedTodo);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @PutMapping("/{todoId}/subtasks/{subTaskId}")
    public ResponseEntity<Todo> updateSubTaskStatus(
            @PathVariable Long todoId,
            @PathVariable Long subTaskId,
            @RequestParam boolean completed) {
        try {
            Todo updatedTodo = todoService.updateSubTaskStatus(todoId, subTaskId, completed);
            return ResponseEntity.ok(updatedTodo);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{todoId}/subtasks/{subTaskId}")
    public ResponseEntity<Todo> removeSubTask(
            @PathVariable Long todoId,
            @PathVariable Long subTaskId) {
        try {
            Todo updatedTodo = todoService.removeSubTaskFromTodo(todoId, subTaskId);
            return ResponseEntity.ok(updatedTodo);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    // Filtrage et recherche
    @GetMapping("/search/tag")
    public List<Todo> getTodosByTag(@RequestParam String tag) {
        return todoService.findByTag(tag);
    }

    @GetMapping("/search/tags")
    public List<Todo> getTodosByTags(@RequestParam List<String> tags) {
        return todoService.findByTags(tags);
    }

    @GetMapping("/filter/completed")
    public List<Todo> getTodosByCompletion(@RequestParam boolean completed) {
        return todoService.findByCompleted(completed);
    }

    @GetMapping("/search/title")
    public List<Todo> searchTodosByTitle(@RequestParam String title) {
        return todoService.searchByTitle(title);
    }

    @GetMapping("/filter/incomplete-subtasks")
    public List<Todo> getTodosWithIncompleteSubTasks() {
        return todoService.findTodosWithIncompleteSubTasks();
    }

    // Récupérer tous les tags
    @GetMapping("/tags")
    public List<String> getAllTags() {
        return todoService.findAllUniqueTags();
    }
}