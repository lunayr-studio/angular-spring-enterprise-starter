# angular-spring-enterprise-starter

Enterprise B2B portal starter pairing **Java 21 / Spring Boot 3** with **Angular 19** (`HttpInterceptorFn`, feature-sliced standalone components, RFC 7807 `ProblemDetail` error handling, `X-Request-Id` MDC correlation, and OpenAPI 3 type sync).

---

## Why This Repo Exists (vs. `spring-nextjs-lockstep`)

While [`spring-nextjs-lockstep`](https://github.com/lunayr-studio/spring-nextjs-lockstep) targets SSR/B2B SaaS storefronts with Next.js 15, **`angular-spring-enterprise-starter`** is built for internal ERPs, regulated back-offices, and enterprise portals where Angular's strict DI, typed `HttpInterceptorFn` pipelines, and centralized error/correlation conventions shine.

```mermaid
sequenceDiagram
    participant UI as Angular Dashboard
    participant INT as ErrorInterceptor
    participant FLT as RequestCorrelationFilter (MDC)
    participant API as Spring Boot Controller
    participant EX as GlobalExceptionHandler (RFC 7807)

    UI->>INT: HTTP Request
    INT->>FLT: POST /api/v1/projects
    FLT->>API: Attach X-Request-Id & MDC
    API-->>EX: Validation Error
    EX-->>INT: 400 ProblemDetail + errors + X-Request-Id
    INT-->>UI: Normalized API Error
```

## Enterprise Architecture Highlights

- **Backend (`backend/`):**
  - Clean layered architecture (`domain`, `application`, `infrastructure`, `api`) on Java 21 + Virtual Threads
  - **RFC 7807 `ProblemDetail`:** `GlobalExceptionHandler` (`@RestControllerAdvice`) normalizes Bean Validation and domain errors into structured problem responses (`errors` map)
  - **Request Correlation:** `RequestCorrelationFilter` (`OncePerRequestFilter`) propagates `X-Request-Id` into SLF4J MDC and HTTP response headers
  - **Observability & Migrations:** Actuator (`/actuator/health`, `/actuator/info`), custom `/api/v1/health`, Flyway (`V1__init_projects.sql`), `ddl-auto: validate`
- **Frontend (`frontend/`):**
  - **Feature-Sliced Standalone Components:** `src/app/features/projects/projects-dashboard.component.ts`
  - **HTTP Error & Correlation Interceptor:** `src/app/core/interceptors/error.interceptor.ts` attaches `X-Request-Id` and extracts RFC 7807 field validation messages
  - **Contract Sync & Unit Tests:** `openapi-typescript` sync (`src/app/models/openapi.d.ts`) and `tests/api-error.test.ts` (`npm test`)

## Quickstart (Docker Compose)

```bash
cp .env.example .env
docker compose up --build
```

- Angular Portal: `http://localhost:4200`
- Backend API: `http://localhost:8080/api/v1/projects`
- Healthcheck: `http://localhost:8080/api/v1/health` (or `/actuator/health`)
- Swagger UI: `http://localhost:8080/swagger-ui.html`

## Local Development (Without Docker)

### Backend

```bash
cd backend
mvn test
mvn spring-boot:run
```

### Frontend

```bash
cd frontend
npm ci
npm run typecheck
npm test
npm start
```

## License

MIT - [LUNAYR Studio](https://lunayr.fr)

## Lunayr Studio Reference Stack

Part of the open-source engineering portfolio maintained by [Lunayr Studio](https://lunayr.fr):

| Repository | Stack | Focus |
| :--- | :--- | :--- |
| [`spring-nextjs-lockstep`](https://github.com/lunayr-studio/spring-nextjs-lockstep) | Java 21 · Spring Boot · Next.js · OpenAPI | Type-safe full-stack contract sync & drift prevention |
| [`angular-spring-enterprise-starter`](https://github.com/lunayr-studio/angular-spring-enterprise-starter) | Java 21 · Spring Boot 3.4 · Angular | Enterprise patterns: RFC 7807 `ProblemDetail`, MDC correlation IDs, HTTP interceptors |
| [`playwright-release-gate`](https://github.com/lunayr-studio/playwright-release-gate) | TypeScript · Playwright · GitHub Actions | Reusable CI release gate for `a11y`, `layout`, `links`, and `seo` |
| [`async-llm-worker-kit`](https://github.com/lunayr-studio/async-llm-worker-kit) | Python · Async Worker · Docker | Queue-backed asynchronous LLM job processing with decoupled API & worker |
