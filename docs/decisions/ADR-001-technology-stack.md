
# ADR-001: Technology Stack Selection

- Status: Accepted
- Date: 2026-12-18
- Decision Owners: Project Engineering Team

## 1. Context

The Inventory Management System requires a maintainable, secure, and scalable technology stack.

The application must support inventory operations, purchasing, sales, user management, reporting, and future business expansion.

The stack should provide strong TypeScript support, relational data integrity, and a practical development workflow.

## 2. Decision

The following technologies have been selected.

| Layer | Technology |
|---|---|
| Frontend Framework | Next.js |
| UI Library | React |
| Programming Language | TypeScript |
| Styling | Tailwind CSS |
| Backend Runtime | Node.js |
| Backend Framework | Express.js 5 |
| Database | PostgreSQL |
| Database Hosting | Neon |
| ORM | Prisma |
| Validation | Zod |
| Password Hashing | Argon2id |
| JWT Operations | JOSE |
| API Architecture | REST |

## 3. Reasons

### Next.js and React

- Component-based user interface development.
- Flexible frontend architecture.
- Strong TypeScript ecosystem.
- Support for scalable application interfaces.

### Express.js

- Lightweight and flexible backend framework.
- Middleware-based request processing.
- Mature Node.js ecosystem.
- Clear separation between API and frontend.

### PostgreSQL

- Strong relational data integrity.
- Transaction support.
- Referential constraints.
- Decimal and JSONB data types.
- Suitable for structured business data.

### Neon

- Managed PostgreSQL hosting.
- Cloud-based database access.
- Development and deployment flexibility.

### Prisma

- Type-safe database access.
- Schema-driven development.
- Migration management.
- Relational query support.

### TypeScript

- Compile-time type checking.
- Improved maintainability.
- Better developer tooling.
- Reduced classes of programming errors.

## 4. Consequences

### Positive

- Clear frontend/backend separation.
- Strong relational database foundation.
- Consistent TypeScript development.
- Easier schema evolution through migrations.
- Flexible future deployment options.

### Trade-offs

- More initial configuration than a single full-stack application.
- Separate frontend and backend deployment considerations.
- Developers must understand relational database design.
- Database connection pooling must be configured appropriately.

## 5. Security Considerations

- Passwords will be hashed using Argon2id.
- JWT operations will use JOSE.
- Refresh tokens will be stored as hashes.
- Protected API endpoints will enforce authorization.
- Environment secrets will remain outside source control.
- Sensitive operations will use database transactions.

## 6. Alternatives Considered

### MongoDB

Not selected because the current business domain depends heavily on relational transactions and structured relationships.

### NestJS

Not selected for the initial backend because Express.js provides a simpler starting point and sufficient architectural flexibility.

### Firebase

Not selected because PostgreSQL provides the relational integrity and transaction model required by the application.

## 7. Final Decision

The selected stack is accepted for the current project.

Future technology changes must be documented through additional Architecture Decision Records.
