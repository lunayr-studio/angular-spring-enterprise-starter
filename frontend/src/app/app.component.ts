import { CommonModule } from "@angular/common";
import { Component, OnInit, inject, signal } from "@angular/core";
import { FormsModule } from "@angular/forms";
import type { ProjectResponse, ProjectStatus } from "./models/api-types";
import { ProjectService } from "./services/project.service";

@Component({
  selector: "app-root",
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <main style="max-width: 48rem; margin: 0 auto;">
      <h1>Angular + Spring Boot Enterprise Portal</h1>
      <p>Contract-first Java 21 / Spring Boot 3 API paired with Angular 19.</p>

      <form (ngSubmit)="submit()" style="display: flex; gap: 0.5rem; margin-bottom: 1.5rem; flex-wrap: wrap;">
        <input
          name="name"
          [(ngModel)]="name"
          placeholder="Project name"
          maxlength="120"
          required
          style="padding: 0.5rem 0.75rem; flex: 1 1 14rem;"
        />
        <select name="status" [(ngModel)]="status" style="padding: 0.5rem 0.75rem;">
          <option value="DISCOVERY">DISCOVERY</option>
          <option value="IN_DELIVERY">IN_DELIVERY</option>
          <option value="LIVE">LIVE</option>
        </select>
        <button type="submit" [disabled]="submitting()" style="padding: 0.5rem 1rem;">
          {{ submitting() ? "Creating..." : "Create" }}
        </button>
      </form>

      @if (error()) {
        <p style="color: #fbbf24;">{{ error() }}</p>
      }

      <ul>
        @for (project of projects(); track project.id) {
          <li>
            <strong>{{ project.name }}</strong> - {{ project.status }}
          </li>
        }
      </ul>
    </main>
  `,
})
export class AppComponent implements OnInit {
  private readonly projectService = inject(ProjectService);

  readonly projects = signal<ProjectResponse[]>([]);
  readonly submitting = signal(false);
  readonly error = signal<string | null>(null);

  name = "";
  status: ProjectStatus = "DISCOVERY";

  ngOnInit(): void {
    this.refresh();
  }

  refresh(): void {
    this.projectService.listProjects().subscribe({
      next: (items) => {
        this.projects.set(items);
        this.error.set(null);
      },
      error: () => {
        this.error.set("API offline. Start the Spring Boot backend on :8080.");
      },
    });
  }

  submit(): void {
    const trimmed = this.name.trim();
    if (!trimmed) {
      return;
    }
    this.submitting.set(true);
    this.projectService.createProject({ name: trimmed, status: this.status }).subscribe({
      next: () => {
        this.name = "";
        this.submitting.set(false);
        this.refresh();
      },
      error: () => {
        this.submitting.set(false);
        this.error.set("Failed to create project.");
      },
    });
  }
}
