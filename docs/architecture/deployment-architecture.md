# Deployment Architecture

**Project:** Inventory Management System  
**Status:** Architecture specification — deployment pending  
**Version:** 1.0

## 1. Objective

The system must support deployment to different hosting providers without requiring changes to core business logic or authentication services.

The architecture separates frontend, backend, database, and optional infrastructure services.

## 2. Application Components

### Frontend
- Next.js
- React
- TypeScript
- Communicates with the backend through HTTPS APIs.
- Keeps access tokens in memory rather than localStorage.

### Backend
- Node.js
- Express 5
- TypeScript
- Prisma ORM
- Zod validation
- JOSE authentication

The backend must remain independently deployable.

### Database
- PostgreSQL
- Prisma migrations
- Neon PostgreSQL as the initial hosted database.

The application should avoid unnecessary provider-specific database features.

## 3. Deployment Topology

The architecture supports:

- Vercel for frontend hosting.
- Render or Railway for backend hosting.
- VPS hosting.
- Docker-based deployment.
- Neon or another PostgreSQL-compatible provider.

These are supported deployment options, not confirmed production selections.

## 4. Recommended Production Request Flow

Preferred topology:

1. Browser requests the Next.js frontend.
2. Frontend sends API requests through HTTPS.
3. Reverse proxy routes `/api/*` to Express.
4. Express validates requests and executes business logic.
5. Prisma communicates with PostgreSQL.
6. Responses return through the same public origin.

Example:

- Frontend: `https://inventory.example.com`
- API: `https://inventory.example.com/api/v1`

This topology simplifies cookie handling and reduces cross-origin configuration.

## 5. Environment Configuration

Configuration must be supplied through environment variables.

Required backend configuration:

| Variable | Purpose |
|---|---|
| NODE_ENV | Runtime environment |
| PORT | Backend listening port |
| FRONTEND_URL | Approved frontend origin |
| DATABASE_URL | Runtime database connection |
| DIRECT_URL | Direct database connection for migrations |
| ACCESS_TOKEN_SECRET | Access-token signing secret |
| ACCESS_TOKEN_ISSUER | JWT issuer |
| ACCESS_TOKEN_AUDIENCE | JWT audience |
| ACCESS_TOKEN_TTL | Access-token lifetime |
| REFRESH_TOKEN_TTL_DAYS | Refresh-token lifetime |

Never commit production secrets to source control.

## 6. Database Connections

- Runtime requests should use the pooled database connection where appropriate.
- Prisma migrations should use the direct database connection.
- Database credentials must be stored securely.
- Production migrations should run as a controlled deployment step.
- Database backups and recovery procedures must be established before production launch.

## 7. Cookie and CORS Configuration

The backend must not assume that frontend and backend share a particular domain.

Cookie configuration must be environment-aware.

Production requirements:

- HTTPS.
- HttpOnly refresh-token cookie.
- Secure cookie.
- Explicit SameSite policy.
- Restricted cookie path.
- Explicit allowed frontend origins.
- CSRF protection for cookie-authenticated state-changing endpoints.

Never use wildcard CORS origins with credentials enabled.

## 8. Scalability

The application should support horizontal scaling.

Components that may require shared infrastructure:

- Redis for distributed rate limiting.
- Centralized logging.
- Shared session/security event monitoring.
- Background job processing.
- Object storage for uploaded files.

In-memory state must not be relied upon for distributed authentication or rate limiting.

## 9. Deployment Security

- Do not expose database ports publicly unless required.
- Use HTTPS for all production traffic.
- Keep secrets outside the repository.
- Run database migrations through controlled deployment processes.
- Use non-root containers where Docker is used.
- Configure health checks.
- Log operational failures without exposing credentials.
- Apply least-privilege database and hosting permissions.

## 10. Current Status

| Component | Status |
|---|---|
| Next.js frontend | Existing project |
| Express backend | Foundation implemented |
| Neon PostgreSQL | Connected |
| Prisma migrations | Implemented |
| Authentication | Pending |
| Docker configuration | Pending |
| Production hosting | Not selected |
| CI/CD | Pending |
| Production monitoring | Pending |

**Architecture principle:** Hosting providers may change, but business logic, authentication rules, and database contracts should remain independent of hosting-specific implementations.