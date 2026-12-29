package fr.lunayr.enterprise.infrastructure;

import fr.lunayr.enterprise.domain.Project;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProjectRepository extends JpaRepository<Project, UUID> {
}
