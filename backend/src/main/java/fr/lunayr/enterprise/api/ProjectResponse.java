package fr.lunayr.enterprise.api;

import fr.lunayr.enterprise.domain.Project;
import fr.lunayr.enterprise.domain.ProjectStatus;
import java.time.Instant;
import java.util.UUID;

public record ProjectResponse(
    UUID id,
    String name,
    ProjectStatus status,
    Instant createdAt
) {
    public static ProjectResponse from(Project project) {
        return new ProjectResponse(
            project.getId(),
            project.getName(),
            project.getStatus(),
            project.getCreatedAt()
        );
    }
}
