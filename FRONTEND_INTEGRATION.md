# JobSwipe — Frontend Integration Guide

This document describes how a web or mobile client should call the JobSwipe backend, including **sample users**, **sample wallet transactions**, and common integration patterns.

---

## Base URL and versioning

| Item | Value |
|------|--------|
| Local API | `http://localhost:3000` |
| Global prefix | `/api` |
| API version | `v1` (URI versioning) |
| **REST base** | `{BASE}/api/v1` |
| **Swagger UI** | `{BASE}/api/docs` |
| **OpenAPI JSON** | `{BASE}/api/docs-json` |
| **Health** | `{BASE}/api/v1/health` (no auth) |

Example: login → `POST http://localhost:3000/api/v1/auth/login`

Configure the frontend with an env var, e.g. `VITE_API_URL=http://localhost:3000` or `NEXT_PUBLIC_API_URL=...`.

**CORS:** backend reads `CORS_ORIGIN` (default `http://localhost:3001`). Set it to your frontend origin in `.env` when not using `*`. This app runs Next.js on `http://localhost:3003` (`npm run dev`); set `CORS_ORIGIN=http://localhost:3003` on the API when testing locally.

---

## Authentication

### Flow

1. **Register** or **login** → receive `accessToken`, `refreshToken`, and `user`.
2. Send **`Authorization: Bearer <accessToken>`** on protected routes.
3. On **401**, call **refresh** with `refreshToken`, store new tokens, retry once.
4. **Logout** clears the server-side refresh token hash.

Default token lifetimes (override via env):

- Access: **900 s** (15 min) — `JWT_ACCESS_EXPIRES_SEC`
- Refresh: **604800 s** (7 days) — `JWT_REFRESH_EXPIRES_SEC`

### Register

`POST /api/v1/auth/register`

```json
{
  "email": "user@example.com",
  "password": "password123",
  "role": "job_seeker",
  "firstName": "Jane",
  "lastName": "Doe"
}
```

**Allowed `role` values:** `freelancer`, `job_seeker`, `recruiter`, `company_admin`  
(Not `super_admin` / `moderator` — those are assigned in admin.)

### Login

`POST /api/v1/auth/login`

```json
{
  "email": "alice.sample@example.test",
  "password": "password123"
}
```

### Response shape (register / login / refresh)

```json
{
  "user": {
    "id": "674000000000000000000001",
    "email": "alice.sample@example.test",
    "role": "job_seeker",
    "firstName": "Alice",
    "lastName": "Nguyen",
    "emailVerified": true,
    "skills": ["TypeScript", "React", "Node.js"],
    "headline": "Full-stack engineer · open to remote",
    "bio": "Sample profile for demos and integration tests.",
    "resumeUrl": null,
    "portfolioUrls": ["https://github.com/example/alice"],
    "experience": [],
    "availabilityStatus": "open",
    "suspended": false
  },
  "accessToken": "<jwt>",
  "refreshToken": "<jwt>"
}
```

### Refresh

`POST /api/v1/auth/refresh`

```json
{
  "refreshToken": "<refreshToken>"
}
```

Returns `{ "accessToken", "refreshToken" }` (no `user` in refresh response).

### Logout

`POST /api/v1/auth/logout` — requires Bearer access token.

---

## Sample users (demo / QA)

Seed these with the backend script (see [Seeding sample data](#seeding-sample-data)).  
**Password for all sample accounts:** `password123`

| Email | Role | User ID (fixed in seed) | Wallet balance | Notes |
|-------|------|-------------------------|----------------|--------|
| `alice.sample@example.test` | `job_seeker` | `674000000000000000000001` | **$350.00** (35 000 cents) | Full profile, skills, experience |
| `bob.sample@example.test` | `recruiter` | `674000000000000000000002` | **$125.00** (12 500 cents) | Use for job owner / application stage updates |
| `carol.sample@example.test` | `freelancer` | `674000000000000000000003` | *(no wallet row)* | Designer skills; wallet created on first wallet API call |

### Quick login (curl)

```bash
curl -s -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"alice.sample@example.test","password":"password123"}'
```

### Frontend storage suggestion

```ts
// After login
localStorage.setItem('accessToken', data.accessToken);
localStorage.setItem('refreshToken', data.refreshToken);
localStorage.setItem('user', JSON.stringify(data.user));
```

```ts
// fetch wrapper
const res = await fetch(`${API_URL}/api/v1/users/me`, {
  headers: { Authorization: `Bearer ${accessToken}` },
});
```

---

## Sample wallet transactions

Amounts are in **USD cents** (integer). Display as `balanceCents / 100` with currency from `wallet.currency` (default `usd`).

Ledger lives in MongoDB collection **`wallet_transactions`** (not `wallet_ledger_entries`).

### Alice (`674000000000000000000001`) — current balance **35 000** cents

| Order | deltaCents | type | description | balanceAfterCents |
|-------|------------|------|-------------|-------------------|
| 1 | +50 000 | `top_up` | Wallet top-up (sample) | 50 000 |
| 2 | −10 000 | `escrow_fund` | Escrow hold for gig #sample-1 | 40 000 |
| 3 | +5 000 | `escrow_release` | Escrow released after milestone (sample) | 45 000 |
| 4 | −10 000 | `withdrawal` | Withdrawal to bank (sample) | 35 000 |

### Bob (`674000000000000000000002`) — current balance **12 500** cents

| Order | deltaCents | type | description | balanceAfterCents |
|-------|------------|------|-------------|-------------------|
| 1 | +25 000 | `top_up` | Wallet top-up (sample) | 25 000 |
| 2 | −2 500 | `subscription` | Pro subscription (sample) | 22 500 |
| 3 | −10 000 | `escrow_fund` | Escrow for contract work (sample) | 12 500 |

### Transaction `type` enum (ledger)

| `type` | Meaning | Typical `deltaCents` sign |
|--------|---------|---------------------------|
| `top_up` | Stripe / wallet credit | positive |
| `subscription` | Plan charge from wallet | negative |
| `escrow_fund` | Funds held in escrow | negative |
| `escrow_release` | Escrow paid to payee | positive (payee) |
| `escrow_refund` | Escrow returned to payer | positive (payer) |
| `withdrawal` | Payout request settled | negative |
| `admin_adjustment` | Admin correction | either |

### API: balance and ledger

```http
GET /api/v1/wallet/balance
Authorization: Bearer <accessToken>
```

```json
{
  "_id": "...",
  "userId": "674000000000000000000001",
  "balanceCents": 35000,
  "currency": "usd",
  "createdAt": "...",
  "updatedAt": "..."
}
```

```http
GET /api/v1/wallet/ledger
Authorization: Bearer <accessToken>
```

Returns an array of ledger entries (newest first, up to 50 by default):

```json
[
  {
    "_id": "...",
    "userId": "674000000000000000000001",
    "deltaCents": -10000,
    "type": "withdrawal",
    "description": "Withdrawal to bank (sample)",
    "balanceAfterCents": 35000,
    "createdAt": "2026-05-09T...",
    "updatedAt": "2026-05-09T..."
  }
]
```

**UI tip:** show `deltaCents` with sign and color; show `balanceAfterCents` as running balance after each row.

### Top-up (Stripe)

```http
POST /api/v1/billing/wallet/top-up-intent
Authorization: Bearer <accessToken>
Content-Type: application/json

{ "amountCents": 5000 }
```

Response (use `clientSecret` with Stripe.js / React Native Stripe SDK):

```json
{
  "clientSecret": "pi_..._secret_...",
  "paymentIntentId": "pi_..."
}
```

Valid range: **50** – **50 000 000** cents per request (server validation).

---

## Seeding sample data

Use a **JobSwipe-only** database in `MONGODB_URI` (e.g. `...mongodb.net/jobswipe`), not a shared DB like `teamsync` (legacy indexes on `users` can break registration).

```bash
mongosh "YOUR_MONGODB_URI" scripts/sample-users-and-transactions.mongosh.js
```

Then restart the API and log in as Alice or Bob.

---

## Endpoint map (by feature)

All paths below are relative to **`/api/v1`**. Unless noted, send **`Authorization: Bearer <accessToken>`**.

### Auth (public except logout)

| Method | Path | Auth |
|--------|------|------|
| POST | `/auth/register` | No |
| POST | `/auth/login` | No |
| POST | `/auth/refresh` | No |
| POST | `/auth/logout` | Yes |

### Users

| Method | Path | Notes |
|--------|------|--------|
| GET | `/users/me` | Current profile |
| PATCH | `/users/me` | Update profile |
| GET | `/users/me/data-export` | GDPR-style JSON export |

### Jobs & projects (listings)

| Method | Path | Auth |
|--------|------|------|
| GET | `/jobs` | No — published list |
| GET | `/jobs/:id` | No |
| POST | `/jobs` | Yes — recruiter roles |
| POST | `/jobs/:id/publish` | Yes |
| GET | `/projects` | No |
| GET | `/projects/:id` | No |
| POST | `/projects` | Yes |
| POST | `/projects/:id/publish` | Yes |

### Search (public)

| Method | Path | Query |
|--------|------|--------|
| GET | `/search/jobs` | `q`, `skills`, `remote`, `sort` (`recent` \| `relevance`), `limit`, `offset` |
| GET | `/search/projects` | same |

### Swipes & matches

| Method | Path |
|--------|------|
| POST | `/swipes` — body: `{ "targetType", "targetId", "direction" }` |
| GET | `/swipes/history?limit=` |
| GET | `/matches` |

`targetType`: `user` \| `job` \| `project`  
`direction`: `left` \| `right` \| `super`

### Applications

| Method | Path | Role |
|--------|------|------|
| POST | `/applications/jobs/:jobId` | `job_seeker`, `freelancer` |
| POST | `/applications/projects/:projectId` | same |
| GET | `/applications/me` | applicant |
| GET | `/applications/jobs/:jobId` | job owner |
| PATCH | `/applications/:applicationId/stage` | recruiter / company_admin |

`stage`: `applied`, `shortlisted`, `interview`, `offer`, `hired`, `rejected`

### Notifications

| Method | Path |
|--------|------|
| GET | `/notifications?limit=&unreadOnly=` |
| PATCH | `/notifications/:id/read` |
| POST | `/notifications/read-all` |

### Messaging (REST)

| Method | Path |
|--------|------|
| GET | `/messaging/conversations` |
| POST | `/messaging/conversations` — `{ "peerUserId" }` (must be matched) |
| GET | `/messaging/conversations/:conversationId/messages?limit=&before=&markRead=` |

### Messaging (WebSocket)

- **Namespace:** `/messaging`
- **URL:** `ws://localhost:3000/messaging` (or `wss://` in production)
- **Auth:** pass JWT in handshake, e.g. `auth: { token: accessToken }` (Socket.IO client)

Events (see Swagger / gateway for payloads): join conversation, send message, typing.

### Wallet & billing

| Method | Path |
|--------|------|
| GET | `/wallet/balance` |
| GET | `/wallet/ledger` |
| POST | `/wallet/withdrawals` — `{ "amountCents", "payoutNote"? }` |
| GET | `/wallet/withdrawals` |
| GET | `/wallet/escrows` |
| POST | `/wallet/escrows` |
| POST | `/wallet/escrows/:escrowId/release` |
| POST | `/wallet/escrows/:escrowId/cancel` |
| POST | `/billing/wallet/top-up-intent` |
| POST | `/billing/checkout/subscription` |
| GET | `/billing/subscription` |

### AI & recommendations (auth)

| Method | Path |
|--------|------|
| GET | `/recommendations/jobs?limit=&q=` |
| GET | `/recommendations/projects?limit=&q=` |
| POST | `/ai/resume/parse-text` — `{ "rawText": "..." }` |

### Admin (roles `super_admin` / `moderator`)

Prefix: `/admin` — stats, users, subscriptions, withdrawals, escrows, fraud-signals, audit-logs, analytics/event-summary.

---

## TypeScript client sketch

```ts
const API = import.meta.env.VITE_API_URL ?? 'http://localhost:3000';

export async function api<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const accessToken = localStorage.getItem('accessToken');
  const res = await fetch(`${API}/api/v1${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      ...options.headers,
    },
  });
  if (res.status === 401 && localStorage.getItem('refreshToken')) {
    const refreshed = await refreshTokens();
    if (refreshed) {
      return api(path, options);
    }
  }
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message ?? res.statusText);
  }
  return res.json() as Promise<T>;
}

async function refreshTokens(): Promise<boolean> {
  const refreshToken = localStorage.getItem('refreshToken');
  if (!refreshToken) return false;
  const res = await fetch(`${API}/api/v1/auth/refresh`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refreshToken }),
  });
  if (!res.ok) return false;
  const data = await res.json();
  localStorage.setItem('accessToken', data.accessToken);
  localStorage.setItem('refreshToken', data.refreshToken);
  return true;
}

// Example: load Alice's ledger after login
export const getWalletLedger = () => api<LedgerEntry[]>('/wallet/ledger');
```

---

## Error handling

| HTTP | Typical cause |
|------|----------------|
| 400 | Validation failed (`message` may be an array from class-validator) |
| 401 | Missing/invalid/expired token, suspended account |
| 403 | Wrong role for route |
| 404 | Resource not found |
| 409 | Email already registered |
| 429 | Rate limit (global throttler) |

Nest validation errors often look like:

```json
{
  "statusCode": 400,
  "message": ["password must be longer than or equal to 8 characters"],
  "error": "Bad Request"
}
```

---

## Role-based UI hints

| Role | Typical screens |
|------|------------------|
| `job_seeker` / `freelancer` | Swipe jobs/projects, apply, matches, messaging, wallet |
| `recruiter` / `company_admin` | Post jobs/projects, review applicants, update stages |
| `super_admin` / `moderator` | Admin dashboard (separate app section) |

---

## Checklist for new frontend environments

1. Set `VITE_API_URL` (or equivalent) to the API host.
2. Align `CORS_ORIGIN` on the API with the frontend URL.
3. Use database name **`jobswipe`** in `MONGODB_URI` (dedicated DB).
4. Run `scripts/sample-users-and-transactions.mongosh.js` for demo users/transactions.
5. Open Swagger at `/api/docs` and use **Authorize** with a login `accessToken`.
6. Implement refresh-on-401 before shipping.

For the full contract, prefer **OpenAPI** at `/api/docs-json` or generate a client with your OpenAPI toolchain.
