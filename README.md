# OrderFlow Intelligence

**OrderFlow Intelligence** is a full-stack e-commerce operations and analytics platform built with **Angular 22, Java 21, Spring Boot 4, and PostgreSQL**.

The project brings together order management, product data, sales analytics, and intelligent business insights in a modern web application.

It is being developed as a production-oriented portfolio project, with an emphasis on maintainable architecture, data integrity, API design, automated testing, and deployment workflows.

> **Project status:** Active development. The backend foundation, infrastructure, product API, and initial frontend features are implemented. Core order management, analytics, authentication, and AI-powered insights are still under development.

## Overview

E-commerce businesses work with operational data from multiple sources: orders, products, customers, inventory, and sales reports.

OrderFlow Intelligence aims to provide a centralized workspace where users can manage this information, import external data, monitor performance, and identify trends.

The project focuses on three areas:

- **Operations:** Managing orders, products, customers, and inventory-related information.
- **Analytics:** Transforming transactional data into actionable business metrics.
- **Intelligence:** Exploring AI-assisted insights to support business decisions.

## Technology Stack

| Layer | Technologies |
| --- | --- |
| Frontend | Angular 22, TypeScript, Signals, SCSS |
| Backend | Java 21, Spring Boot 4, Spring MVC, Spring Security |
| Persistence | PostgreSQL, Spring Data JPA, Hibernate, Flyway |
| Validation | Jakarta Bean Validation |
| Infrastructure | Docker, Docker Compose, Render, Neon PostgreSQL |
| CI/CD | GitHub Actions |
| Code Quality | ESLint, Prettier, Spotless, Husky, lint-staged, Commitlint |
| Dependency Management | Maven, npm, Dependabot |

## Current Implementation

### Backend

- Spring Boot REST API with a layered application structure.
- Product creation and retrieval endpoints.
- Product data validation using Jakarta Bean Validation.
- Duplicate SKU conflict handling.
- PostgreSQL persistence with Spring Data JPA.
- Version-controlled database migrations with Flyway.
- Initial Spring Security configuration using HTTP Basic authentication.
- Public health-check endpoint.
- Telegram notification service foundation.
- Maven build and automated formatting checks.

### Frontend

- Angular standalone application.
- Feature-oriented project structure.
- Initial order interface and reusable components.
- CSV order import with file validation.
- CSV column mapping and data preview.
- Row-level validation and import error reporting.
- ESLint and Prettier integration.

### Infrastructure and Developer Experience

- Docker Compose environment for local PostgreSQL.
- Multi-stage Docker build for the backend.
- Backend deployment to Render.
- Cloud PostgreSQL database hosted on Neon.
- GitHub Actions pipeline for backend verification and deployment.
- Conventional Commits enforced through Git hooks.
- Automated Java and frontend formatting checks.
- Dependabot configuration for dependency maintenance.

## Planned Features

### Order and Customer Management

- Customer records and management workflows.
- Order creation, updating, and status tracking.
- Search, filtering, sorting, and pagination.
- Order history and related business records.
- Inventory management and stock monitoring.

### Data Import and Analytics

- Persistent import of validated CSV data.
- Sales performance dashboards.
- Revenue and order trends.
- Product performance analytics.
- Customer and inventory metrics.
- Date-range filters and reporting.

### AI Insights

The planned intelligence module will explore data-driven functionality such as:

- Sales trend summaries.
- Identification of unusual business patterns.
- Product performance insights.
- Inventory-related recommendations.
- Natural-language explanations of business metrics.

AI capabilities will be introduced incrementally and evaluated against measurable business use cases.

### Authentication and Authorization

- User authentication.
- Role-based access control.
- Protected application routes.
- Server-side authorization.
- Secure management of user sessions and credentials.

## Architecture

OrderFlow follows a monorepo structure with independently organized frontend, backend, and infrastructure components.

```text
orderflow/
├── frontend/            # Angular web application
├── backend/             # Spring Boot REST API
├── infra/               # Docker Compose and infrastructure
├── .github/
│   ├── workflows/       # CI/CD workflows
│   └── dependabot.yml   # Dependency updates
├── .husky/              # Git hooks
└── README.md
```

### Backend Architecture

The backend uses a layered design:

**Controller → Service → Repository → PostgreSQL**

- **Controllers** expose HTTP endpoints and handle API input/output.
- **Services** implement business rules and transaction boundaries.
- **Repositories** provide access to persistent entities.
- **DTOs** define request and response contracts.
- **Flyway migrations** manage database schema changes.

The architecture is intended to evolve alongside the application's business requirements.

## Getting Started

### Prerequisites

- Java 21
- Node.js compatible with Angular 22
- npm
- Docker and Docker Compose

### 1. Clone the Repository

```bash
git clone https://github.com/Ragnorosss/orderflow.git
cd orderflow
```

### 2. Configure PostgreSQL

Start the local PostgreSQL instance using the Docker Compose configuration in `infra/`.

The local development environment uses PostgreSQL on port `5433`.

### 3. Configure the Backend

Provide the required backend environment variables:

```dotenv
DB_URL=jdbc:postgresql://localhost:5433/orderflow
DB_USERNAME=your_username
DB_PASSWORD=your_password

API_ADMIN_USERNAME=your_admin_username
API_ADMIN_PASSWORD=your_admin_password

TELEGRAM_BOT_TOKEN=
TELEGRAM_CHAT_ID=
```

Store credentials locally and never commit real environment files.

### 4. Start the Backend

From the `backend` directory:

```bash
./mvnw spring-boot:run
```

The API runs on:

```text
http://localhost:8080
```

Health endpoint:

```text
GET /api/health
```

### 5. Start the Frontend

From the `frontend` directory:

```bash
npm ci
npm start
```

The Angular development server uses port `4200` by default.

## Development and Quality Checks

### Frontend

```bash
cd frontend
npx ng lint
npx ng build
```

### Backend

```bash
cd backend
./mvnw spotless:check
./mvnw clean verify
```

Code formatting and commit conventions are enforced through the project's tooling.

### Commit Convention

The repository follows Conventional Commits:

```text
feat(frontend): add dashboard components
fix(backend): handle duplicate product SKU
refactor(backend): simplify product service
test(backend): add product integration tests
ci: improve backend deployment
docs: update project documentation
```

## Deployment

The backend is deployed using Docker on Render, with PostgreSQL hosted on Neon.

**Backend API:** https://orderflow-api-ln51.onrender.com

**Health check:** https://orderflow-api-ln51.onrender.com/api/health

Frontend production deployment and the complete public demo are planned.

## Roadmap

- [x] Initialize Angular and Spring Boot applications
- [x] Configure PostgreSQL and Flyway
- [x] Implement the initial Product API
- [x] Configure local Docker infrastructure
- [x] Deploy backend and cloud database
- [x] Configure backend CI/CD
- [x] Integrate code quality and formatting tools
- [x] Implement initial CSV import validation
- [ ] Add persistent order and customer management
- [ ] Implement production-ready authentication and authorization
- [ ] Complete frontend-to-backend integration
- [ ] Develop analytics dashboards
- [ ] Add comprehensive unit and integration tests
- [ ] Implement and evaluate AI-powered insights
- [ ] Deploy the frontend and publish a public demo
- [ ] Add screenshots, architecture diagrams, and API documentation

## Security

OrderFlow is under active development and should not yet be treated as a production-ready commercial system.

The project follows these development principles:

- Keep credentials and secrets outside version control.
- Validate API input on the server.
- Enforce authorization at the API boundary.
- Use database constraints to protect data integrity.
- Use fictional data for demonstrations.
- Introduce security improvements before enabling broader public access.

## License

A license has not yet been selected. Until a license is added, the source code remains subject to standard copyright protections.
