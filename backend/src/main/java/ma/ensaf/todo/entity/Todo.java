package ma.ensaf.todo.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "todos")
public class Todo {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    private String description;

    private boolean completed = false;

    private LocalDateTime createdAt = LocalDateTime.now();

    // Tags avec table de jointure pour MySQL
    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(
            name = "todo_tags",
            joinColumns = @JoinColumn(name = "todo_id"),
            uniqueConstraints = @UniqueConstraint(columnNames = {"todo_id", "tag"})
    )
    @Column(name = "tag", length = 50)
    private List<String> tags = new ArrayList<>();

    // Sous-tâches avec relation OneToMany
    @OneToMany(cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.LAZY)
    @JoinColumn(name = "todo_id")
    private List<SubTask> subTasks = new ArrayList<>();

    // Constructeurs
    public Todo() {}

    public Todo(String title, String description) {
        this.title = title;
        this.description = description;
    }

    // Getters et Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public boolean isCompleted() { return completed; }
    public void setCompleted(boolean completed) { this.completed = completed; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public List<String> getTags() { return tags; }
    public void setTags(List<String> tags) { this.tags = tags; }

    public List<SubTask> getSubTasks() { return subTasks; }
    public void setSubTasks(List<SubTask> subTasks) { this.subTasks = subTasks; }

    // Méthodes utilitaires pour gérer les tags
    public void addTag(String tag) {
        if (tag != null && !tag.trim().isEmpty() && !this.tags.contains(tag.trim())) {
            this.tags.add(tag.trim());
        }
    }

    public void removeTag(String tag) {
        this.tags.remove(tag);
    }

    // Méthodes utilitaires pour les sous-tâches
    public void addSubTask(SubTask subTask) {
        if (subTask != null) {
            this.subTasks.add(subTask);
        }
    }

    public void removeSubTask(SubTask subTask) {
        this.subTasks.remove(subTask);
    }
}