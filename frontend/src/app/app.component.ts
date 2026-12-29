import { Component } from "@angular/core";
import { ProjectsDashboardComponent } from "./features/projects/projects-dashboard.component";

@Component({
  selector: "app-root",
  standalone: true,
  imports: [ProjectsDashboardComponent],
  template: `
    <main style="max-width: 48rem; margin: 0 auto;">
      <h1>Angular + Spring Boot Enterprise Portal</h1>
      <p>Contract-first Java 21 / Spring Boot 3 API paired with Angular 19.</p>
      <app-projects-dashboard />
    </main>
  `,
})
export class AppComponent {}
