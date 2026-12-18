
# Inventory Management System — Technical Documentation

## 1. Overview

This documentation describes the architecture, database design, technical decisions, API contracts, security controls, testing strategy, and deployment procedures of the Inventory Management System.

The project is being developed as a production-oriented inventory management platform.

## 2. Documentation Structure

| Document | Description |
|---|---|
| [System Architecture](architecture/system-architecture.md) | Application architecture and component responsibilities |
| [Database Design](database/database-design.md) | Database models, relationships, and business constraints |
| [API Documentation](api/) | REST API contracts and endpoint specifications |
| [Security Guidelines](security/) | Authentication, authorization, and security policies |
| [Deployment Guide](deployment/) | Environment configuration and deployment procedures |
| [Technology Stack ADR](decisions/ADR-001-technology-stack.md) | Rationale behind the technology choices |

## 3. Technology Stack

### Frontend
- Next.js
- React
- TypeScript
- Tailwind CSS

### Backend
- Node.js
- Express.js 5
- TypeScript
- Zod

### Database
- PostgreSQL
- Neon
- Prisma ORM

### Authentication (planned implementation)
- Argon2id password hashing
- JOSE for JWT operations
- HTTP-only cookies
- Refresh token rotation

## 4. Current Project Status

| Component | Status |
|---|---|
| Existing Next.js frontend | Present |
| Express backend foundation | Implemented |
| Neon PostgreSQL connection | Verified |
| Prisma database schema | Implemented |
| Database migrations | Applied |
| Auth session database model | Implemented |
| Authentication APIs | Pending |
| Authorization middleware | Pending |
| Inventory business APIs | Pending |
| Automated backend tests | Pending |
| Production deployment | Pending |

## 5. Documentation Principles

- Documentation must reflect the actual implementation.
- Every significant architecture decision should be recorded.
- API documentation must include request and response examples.
- Security-sensitive configuration must never expose credentials.
- Documentation must be updated when implementation changes.

## 6. Versioning

Documentation version: 1.0.0

Last updated: 2026-12-18

Project stage: Backend foundation and authentication preparation.

## Technical Documentation

The technical documentation is maintained in the [`docs/`](docs/README.md) directory.

It covers:

- System architecture
- Database design
- API specifications
- Security guidelines
- Deployment procedures
- Architecture decisions

Start with the [Documentation Index](docs/README.md).