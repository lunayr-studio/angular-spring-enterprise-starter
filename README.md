# angular-spring-enterprise-starter

Enterprise B2B portal starter pairing **Java 21 / Spring Boot 3** with **Angular 19** (`HttpInterceptorFn`, feature-sliced standalone components, RFC 7807 `ProblemDetail` error handling, `X-Request-Id` MDC correlation, and OpenAPI 3 type sync).

---

## Why This Repo Exists (vs. `spring-nextjs-lockstep`)

While [`spring-nextjs-lockstep`](https://github.com/lunayr-studio/spring-nextjs-lockstep) targets SSR/B2B SaaS storefronts with Next.js 15, **`angular-spring-enterprise-starter`** is built for internal ERPs, regulated back-offices, and enterprise portals where Angular's strict DI, typed `HttpInterceptorFn` pipelines, and centralized error/correlation conventions shine.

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

## LUNAYR Reference Stack

| Repository | Purpose | Stack |
|---|---|---|
| [`angular-spring-enterprise-starter`](https://github.com/lunayr-studio/angular-spring-enterprise-starter) | Enterprise B2B portals &amp; ERPs | Java 21, Spring Boot 3, Angular 19 |
| [`spring-nextjs-lockstep`](https://github.com/lunayr-studio/spring-nextjs-lockstep) | Contract-first SaaS with CI drift gate | Java 21, Spring Boot 3, Next.js 15 |
| [`async-llm-worker-kit`](https://github.com/lunayr-studio/async-llm-worker-kit) | Async AI workers with Pydantic fallbacks | Python 3.12, FastAPI, Redis |
| [`playwright-release-gate`](https://github.com/lunayr-studio/playwright-release-gate) | Pre-deploy visual, SEO &amp; a11y CI gate | TypeScript, Playwright, GitHub Actions |

## License

MIT - [LUNAYR Studio](https://lunayr.fr)
