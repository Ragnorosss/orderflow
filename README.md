# OrderFlow

**OrderFlow** is an open-source, full-stack order management application built with **Angular**, **Spring Boot**, and **PostgreSQL**.

> **Project status:** Planning / initial setup. The features described below are planned and are not yet implemented.

## Overview

OrderFlow is a portfolio project designed to demonstrate practical full-stack development, API design, authentication and role-based access control, database migrations, testing, and reproducible local development.

The initial release will focus on a simple workflow for managing customers and their orders.

## Planned MVP

- Sign in and role-based access (**Admin** and **Staff**)
- Customer management
- Order creation and management
- Order status tracking
- Search and filtering
- Basic dashboard with order metrics
- Input validation and error handling

## Technology stack

| Layer | Technologies |
| --- | --- |
| Frontend | Angular, TypeScript, Signals, Reactive Forms |
| Backend | Java, Spring Boot, Spring Security, Spring Data JPA |
| Database | PostgreSQL, Flyway |
| Infrastructure | Docker Compose, GitHub Actions |

## Repository structure

```text
orderflow/
├── frontend/   # Angular application
├── backend/    # Spring Boot API
├── infra/      # Local infrastructure and Docker Compose
├── docs/       # Architecture notes and API documentation
└── README.md
```

The directories are scaffolding placeholders until the applications are initialized.

## Getting started

Local setup instructions will be added after the Angular and Spring Boot applications and Docker Compose configuration are created.

**Planned prerequisites:** a compatible JDK, Node.js, Angular CLI, and Docker with Compose. Exact supported versions will be documented once selected and tested.

## Development roadmap

- [ ] Initialize Angular frontend and Spring Boot backend
- [ ] Configure PostgreSQL with Docker Compose
- [ ] Add a backend health endpoint and connect the frontend to the API
- [ ] Design the data model and add Flyway migrations
- [ ] Implement authentication and Admin/Staff authorization
- [ ] Implement customers and orders CRUD
- [ ] Add status management, filtering, and dashboard
- [ ] Add automated tests and GitHub Actions CI
- [ ] Publish screenshots, architecture notes, and a demo

## Quality and security goals

- Validate incoming API data and enforce authorization on the server
- Never commit secrets; provide an `.env.example` where applicable
- Use fictional demo data only
- Cover critical business logic with automated tests
- Document the API and important architectural decisions

## License

A license will be specified before the project is released for reuse. Until then, no open-source license is granted by this README alone.
