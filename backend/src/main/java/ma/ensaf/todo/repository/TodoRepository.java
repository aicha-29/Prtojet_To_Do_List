package ma.ensaf.todo.repository;

import ma.ensaf.todo.entity.Todo;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface TodoRepository extends JpaRepository<Todo, Long> {

    // Trouver les todos par tag (requête spécifique pour MySQL)
    @Query("SELECT t FROM Todo t JOIN t.tags tag WHERE tag = :tag")
    List<Todo> findByTag(@Param("tag") String tag);

    // Trouver les todos par multiple tags
    @Query("SELECT DISTINCT t FROM Todo t JOIN t.tags tag WHERE tag IN :tags")
    List<Todo> findByTags(@Param("tags") List<String> tags);

    // Trouver les todos par statut de complétion
    List<Todo> findByCompleted(boolean completed);

    // Trouver les todos qui contiennent un mot dans le titre
    List<Todo> findByTitleContainingIgnoreCase(String title);

    // Trouver les todos avec des sous-tâches non complétées
    @Query("SELECT t FROM Todo t JOIN t.subTasks st WHERE st.completed = false")
    List<Todo> findTodosWithIncompleteSubTasks();
}