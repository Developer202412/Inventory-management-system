
# System Architecture

## 1. Introduction

The Inventory Management System is a web-based application designed to manage products, categories, suppliers, purchases, sales, and stock movements.

The system uses a separate frontend and backend architecture.

The frontend communicates with the backend through versioned REST APIs. The backend handles business rules, authentication, authorization, data validation, and database operations.

## 2. Architectural Style

The application follows a layered architecture:

- Presentation Layer: Next.js frontend.
- API Layer: Express.js REST API.
- Business Logic Layer: Application services.
- Data Access Layer: Prisma ORM.
- Persistence Layer: PostgreSQL hosted on Neon.

## 3. High-Level Architecture

```mermaid
flowchart TD
    U[User] --> FE[Next.js Frontend]
    FE -->|HTTP / REST API| API[Express.js API]
    API --> MW[Middleware]
    MW --> CTRL[Controllers]
    CTRL --> SVC[Business Services]
    SVC --> DAL[Prisma ORM]
    DAL --> DB[(Neon PostgreSQL)]

    SVC --> AUTH[Authentication Services]
    SVC --> INV[Inventory Services]
    SVC --> PUR[Purchase Services]
    SVC --> SALES[Sales Services]
```

## 4. Component Responsibilities

### 4.1 Frontend

The Next.js frontend is responsible for:

- User interface rendering.
- Form interactions.
- Client-side input feedback.
- API communication.
- Dashboard and reporting presentation.
- Protected page navigation.

The frontend must not be trusted to enforce security or business rules.

### 4.2 Backend

The Express.js backend is responsible for:

- REST API endpoints.
- Request validation.
- Authentication and authorization.
- Business rule enforcement.
- Inventory calculations.
- Transaction management.
- Error handling.
- Audit logging.

### 4.3 Database

PostgreSQL stores persistent application data.

Prisma ORM provides:

- Database access.
- Schema management.
- Type-safe queries.
- Database migrations.
- Relational data management.

Neon provides the hosted PostgreSQL environment.

## 5. Backend Request Lifecycle

```mermaid
flowchart TD
    A[Incoming HTTP Request] --> B[Express Middleware]
    B --> C[Authentication]
    C --> D[Authorization]
    D --> E[Request Validation]
    E --> F[Controller]
    F --> G[Business Service]
    G --> H[Prisma]
    H --> I[(PostgreSQL)]
    I --> J[Service Response]
    J --> K[HTTP Response]
```

The authentication and authorization stages apply to protected routes. Public routes may use a different middleware sequence.

## 6. Security Principles

- Validate all untrusted input on the server.
- Never store plain-text passwords.
- Never expose database credentials to the frontend.
- Enforce authorization on the backend.
- Use database transactions for multi-step inventory operations.
- Apply rate limiting to sensitive endpoints.
- Avoid returning internal errors or secrets to clients.

## 7. Inventory Consistency

Inventory changes must be performed through controlled business operations.

For example, completing a sale must:

1. Verify the sale is eligible for completion.
2. Verify sufficient stock exists.
3. Decrease product stock.
4. Create stock movement records.
5. Update the sale status.
6. Commit all changes atomically.

If any operation fails, the entire transaction must roll back.

The same principle applies to purchase receipts and stock reversals.

## 8. Current Implementation Status

The backend foundation, PostgreSQL connection, Prisma schema, and database migrations have been implemented.

Authentication endpoints, service layers, inventory operations, and frontend-to-backend integration remain under development.

This document describes the target architecture as well as the current implementation status. Planned components must not be treated as completed features.
