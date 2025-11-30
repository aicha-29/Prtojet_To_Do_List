package ma.ensaf.todo.service;

import ma.ensaf.todo.entity.SubTask;
import ma.ensaf.todo.entity.Todo;
import ma.ensaf.todo.repository.TodoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class TodoService {

    @Autowired
    private TodoRepository todoRepository;

    // Méthodes existantes
    public List<Todo> findAll() {
        return todoRepository.findAll();
    }

    public Optional<Todo> findById(Long id) {
        return todoRepository.findById(id);
    }

    public Todo save(Todo todo) {
        return todoRepository.save(todo);
    }

    public void deleteById(Long id) {
        todoRepository.deleteById(id);
    }

    // Nouvelles méthodes pour les fonctionnalités avancées

    // Gestion des tags
    public Todo addTagToTodo(Long todoId, String tag) {
        Optional<Todo> todoOpt = todoRepository.findById(todoId);
        if (todoOpt.isPresent()) {
            Todo todo = todoOpt.get();
            todo.addTag(tag);
            return todoRepository.save(todo);
        }
        throw new RuntimeException("Todo non trouvé avec l'id: " + todoId);
    }

    public Todo removeTagFromTodo(Long todoId, String tag) {
        Optional<Todo> todoOpt = todoRepository.findById(todoId);
        if (todoOpt.isPresent()) {
            Todo todo = todoOpt.get();
            todo.removeTag(tag);
            return todoRepository.save(todo);
        }
        throw new RuntimeException("Todo non trouvé avec l'id: " + todoId);
    }

    // Gestion des sous-tâches
    public Todo addSubTaskToTodo(Long todoId, SubTask subTask) {
        Optional<Todo> todoOpt = todoRepository.findById(todoId);
        if (todoOpt.isPresent()) {
            Todo todo = todoOpt.get();
            todo.addSubTask(subTask);
            return todoRepository.save(todo);
        }
        throw new RuntimeException("Todo non trouvé avec l'id: " + todoId);
    }

    public Todo updateSubTaskStatus(Long todoId, Long subTaskId, boolean completed) {
        Optional<Todo> todoOpt = todoRepository.findById(todoId);
        if (todoOpt.isPresent()) {
            Todo todo = todoOpt.get();
            for (SubTask subTask : todo.getSubTasks()) {
                if (subTask.getId().equals(subTaskId)) {
                    subTask.setCompleted(completed);
                    break;
                }
            }
            return todoRepository.save(todo);
        }
        throw new RuntimeException("Todo non trouvé avec l'id: " + todoId);
    }

    public Todo removeSubTaskFromTodo(Long todoId, Long subTaskId) {
        Optional<Todo> todoOpt = todoRepository.findById(todoId);
        if (todoOpt.isPresent()) {
            Todo todo = todoOpt.get();
            todo.getSubTasks().removeIf(st -> st.getId().equals(subTaskId));
            return todoRepository.save(todo);
        }
        throw new RuntimeException("Todo non trouvé avec l'id: " + todoId);
    }

    // Méthodes de filtrage
    public List<Todo> findByTag(String tag) {
        return todoRepository.findByTag(tag);
    }

    public List<Todo> findByTags(List<String> tags) {
        return todoRepository.findByTags(tags);
    }

    public List<Todo> findByCompleted(boolean completed) {
        return todoRepository.findByCompleted(completed);
    }

    public List<Todo> searchByTitle(String title) {
        return todoRepository.findByTitleContainingIgnoreCase(title);
    }

    public List<Todo> findTodosWithIncompleteSubTasks() {
        return todoRepository.findTodosWithIncompleteSubTasks();
    }

    // Récupérer tous les tags uniques
    public List<String> findAllUniqueTags() {
        return todoRepository.findAll().stream()
                .flatMap(todo -> todo.getTags().stream())
                .distinct()
                .toList();
    }
}