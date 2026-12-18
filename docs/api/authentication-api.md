# Authentication API Specification

**Project:** Inventory Management System  
**Base URL:** `/api/v1`  
**Module:** Authentication and Session Management  
**Status:** Design specification — implementation pending  
**Version:** 1.0

---

## 1. Overview

The authentication module provides secure login, access-token verification, refresh-token rotation, and session management.

The system uses administrator-managed accounts. Public registration is disabled.

### Authentication strategy

- Access token: JWT signed using JOSE.
- Access-token lifetime: 15 minutes.
- Refresh token: Cryptographically random opaque token.
- Refresh-token storage: HttpOnly cookie.
- Refresh-token persistence: SHA-256 hash in `AuthSession`.
- Password hashing: Argon2id.

## 2. Endpoint Summary

| Method | Endpoint | Authentication | Purpose |
|---|---|---|---|
| POST | `/auth/login` | Public | Authenticate user |
| POST | `/auth/refresh` | Refresh cookie | Rotate refresh token |
| POST | `/auth/logout` | Refresh cookie | Revoke current session |
| POST | `/auth/logout-all` | Access token | Revoke all user sessions |
| GET | `/auth/me` | Access token | Retrieve authenticated user |

There is deliberately no public `/auth/register` endpoint.

Account creation belongs to the protected user-management module.

## 3. Login

### `POST /api/v1/auth/login`

Authenticates an existing active user.

**Request body:**

```json
{
  "email": "admin@example.com",
  "password": "your-password"
}
```

**Success response — HTTP 200:**

```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "user-uuid",
      "firstName": "John",
      "lastName": "Doe",
      "email": "admin@example.com",
      "role": "ADMIN"
    },
    "accessToken": "signed-access-token",
    "expiresIn": 900
  }
}
```

The refresh token must be issued through an HttpOnly cookie, not included in the JSON response.

**Possible errors:**

- `400` — Invalid request data.
- `401` — Invalid credentials.
- `403` — Account inactive or access restricted.
- `429` — Too many login attempts.
- `500` — Internal server error.

Login errors must not reveal whether an email address exists.

## 4. Refresh Access Token

### `POST /api/v1/auth/refresh`

Uses the refresh-token cookie to issue a new access token and rotate the refresh token.

**Request body:** None.

**Success response — HTTP 200:**

```json
{
  "success": true,
  "message": "Session refreshed",
  "data": {
    "accessToken": "new-signed-access-token",
    "expiresIn": 900
  }
}
```

The response must also set a new refresh-token cookie.

The previous refresh token must become unusable.

**Possible errors:**

- `401` — Missing, expired, invalid, or revoked refresh token.
- `403` — User account inactive.
- `429` — Too many refresh requests.
- `500` — Internal server error.

Refresh-token reuse must trigger token-family revocation.

## 5. Logout

### `POST /api/v1/auth/logout`

Revokes the current refresh-token session and clears the refresh-token cookie.

**Request body:** None.

**Success response — HTTP 200:**

```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

The endpoint should handle an already-invalid or missing refresh cookie safely and clear the browser cookie.

## 6. Logout All Sessions

### `POST /api/v1/auth/logout-all`

Requires a valid access token.

Revokes all active sessions belonging to the authenticated user.

**Headers:**

```http
Authorization: Bearer ACCESS_TOKEN
```

**Success response — HTTP 200:**

```json
{
  "success": true,
  "message": "All sessions revoked successfully"
}
```

The current browser's refresh cookie must also be cleared.

Other devices will be required to authenticate again when their refresh tokens are next used. Their already-issued access tokens may remain valid until expiration unless additional session-revocation checks are implemented.

## 7. Get Authenticated User

### `GET /api/v1/auth/me`

Returns the current authenticated user's profile.

**Headers:**

```http
Authorization: Bearer ACCESS_TOKEN
```

**Success response — HTTP 200:**

```json
{
  "success": true,
  "data": {
    "id": "user-uuid",
    "firstName": "John",
    "lastName": "Doe",
    "email": "admin@example.com",
    "role": "ADMIN",
    "isActive": true
  }
}
```

Never return:

- Password hashes.
- Refresh-token hashes.
- Internal authentication secrets.
- Sensitive session metadata.

## 8. Account Creation Policy

Public registration is disabled.

New accounts will be created through a protected user-management endpoint:

`POST /api/v1/users`

This endpoint will be available only to authorized administrators.

### Role creation rules

| Creator | Roles allowed |
|---|---|
| SUPER_ADMIN | ADMIN, MANAGER, STAFF |
| ADMIN | MANAGER, STAFF |
| MANAGER | None |
| STAFF | None |

Creating or promoting another SUPER_ADMIN must require a separate, explicitly authorized operation. The initial SUPER_ADMIN must be provisioned through a secure bootstrap procedure, not public registration.

### Initial password policy

When an administrator creates a user:

1. The server generates a cryptographically secure temporary password.
2. The password is hashed using Argon2id.
3. The temporary password is returned only once to the authorized creator.
4. The account is marked as requiring a password change.
5. The user must change the temporary password before normal application use.

The implementation will require a `mustChangePassword` field on the User model and a protected password-change workflow.

Temporary passwords must never appear in application logs.

## 9. Standard Response Format

All API responses should follow a consistent structure.

**Success:**

```json
{
  "success": true,
  "message": "Operation completed successfully",
  "data": {}
}
```

**Error:**

```json
{
  "success": false,
  "message": "Request failed",
  "errors": []
}
```

Validation errors should identify invalid fields without exposing internal implementation details.

## 10. Implementation Requirements

- Validate all request bodies using Zod.
- Hash passwords using Argon2id.
- Verify access tokens using JOSE.
- Explicitly configure JWT algorithms, issuer and audience.
- Store only refresh-token hashes.
- Rotate refresh tokens transactionally.
- Detect refresh-token reuse.
- Protect authentication endpoints with rate limiting.
- Enforce Origin and CSRF protections for cookie-authenticated endpoints.
- Clear cookies using the same path and cookie attributes used when setting them.
- Never expose password hashes or tokens in logs.
- Use generic login error messages.
- Reject inactive accounts.
- Use centralized error handling.

## 11. Testing Requirements

Tests must cover:

1. Login with valid credentials.
2. Login with invalid credentials.
3. Login with an inactive account.
4. Login with a missing email or password.
5. Access to protected endpoints without a token.
6. Access with an expired access token.
7. Access with a malformed token.
8. Successful refresh-token rotation.
9. Reuse of an old refresh token.
10. Refresh-token expiration.
11. Logout and session revocation.
12. Logout-all.
13. Concurrent refresh requests.
14. Rate-limit enforcement.
15. CSRF and Origin validation.
16. Password-change enforcement for newly created accounts.

---

**Important:** This document defines the target API contract. Endpoints are not implemented until their code and tests are completed.