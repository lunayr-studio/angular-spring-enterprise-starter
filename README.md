# angular-spring-enterprise-starter

Enterprise B2B portal starter pairing **Java 21 / Spring Boot 3** (Clean Architecture, Virtual Threads, PostgreSQL 16, Flyway, OpenAPI 3, RFC 7807 Problem Details) with **Angular 19** (standalone components, strict TypeScript, `HttpClient`, and `openapi-typescript` contract sync).

---

## Architecture

- **`backend/`** - Java 21 + Spring Boot 3.4 REST API (`domain`, `application`, `infrastructure`, `api`), Flyway migrations (`V1__init_projects.sql`), `ddl-auto: validate`, Bean Validation, RFC 7807 `problemdetails`, externalized CORS (`WebConfig.java`), Actuator `/actuator/health`, and `springdoc-openapi`.
- **`frontend/`** - Angular 19 standalone application with strict TypeScript, `ProjectService` over `HttpClient`, `openapi.d.ts` contract sync (`npm run sync:api`), and Nginx production container.
- **`docker-compose.yml`** - Orchestrates PostgreSQL 16 (`pg_isready`) -> Spring Boot API (`/actuator/health`) -> Angular frontend (`:4200`).

## Quickstart (Docker Compose)

```bash
docker compose up --build
```

- Angular Portal: `http://localhost:4200`
- Backend API: `http://localhost:8080/api/v1/projects`
- Swagger UI: `http://localhost:8080/swagger-ui.html`
- OpenAPI JSON: `http://localhost:8080/v3/api-docs`
- Healthcheck: `http://localhost:8080/actuator/health`

## Syncing Angular Types from Backend OpenAPI

With the backend running on `:8080`:

```bash
cd frontend
npm run sync:api
npm run typecheck
```

`npm run sync:api` updates `src/app/models/openapi.d.ts`, while `src/app/models/api-types.ts` keeps stable schema exports for Angular services and components.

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
npm start
```

## License

MIT - [LUNAYR Studio](https://lunayr.fr)
