# 101analysist — Business Analytics Dashboard

A production-ready starter for your business analytics dashboard. It tracks:
- Classes taught
- Income earned (by class type and overall)
- Attendance
- Recurring customers / retention
- Price points
- Marketing efforts per class/campaign

## Stack
- **Backend:** Node.js, Express, Prisma, PostgreSQL
- **Frontend:** React (Vite), Recharts
- **Auth (optional to add later):** JWT
- **Local DB:** Docker (PostgreSQL)

---

## Quick Start

### 0) Prereqs
- Node 18+
- Docker (for local Postgres) or a remote Postgres URL (Neon/Supabase)
- pnpm or npm

### 1) Boot Postgres locally
```bash
docker compose up -d
```
This exposes Postgres on `localhost:5432` with user `postgres` / password `postgres`, DB `analytics`.

### 2) Backend setup
```bash
cd server
cp .env.example .env
# If using remote Postgres, edit DATABASE_URL in .env accordingly

pnpm install   # or npm install
pnpm prisma migrate dev --name init
pnpm prisma db seed
pnpm dev
```
Server runs on `http://localhost:4000` by default.

### 3) Frontend setup
```bash
cd ../web
pnpm install   # or npm install
pnpm dev
```
Frontend runs on `http://localhost:5173` and proxies requests to the backend.

### 4) Deploying
- **DB:** Neon or Supabase (copy DATABASE_URL to `server/.env`)
- **Backend:** Render/Railway (set env var `DATABASE_URL`)
- **Frontend:** Vercel/Netlify (set `VITE_API_BASE` to your backend URL)

---

## Environment Variables

Root `.env.example` is informational; use the ones inside **server** and **web**:

- `server/.env`:
  - `DATABASE_URL` — Postgres connection string
  - `PORT` — API port (default 4000)

- `web/.env` (optional):
  - `VITE_API_BASE` — API base URL (default `http://localhost:4000`)

---

## API Endpoints
- `GET /api/summary` — KPI rollups (revenue MTD/YTD, attendance, retention)
- `GET /api/classes` — classes with attendance & income
- `GET /api/customers/recurring` — list of recurring customers
- `GET /api/attendance/trend` — attendance grouped by month
- `GET /api/revenue/trend` — revenue grouped by month
- `GET /api/marketing/roi` — basic ROI per campaign

---

## Next Up
- Add JWT auth (only you can log in)
- Stripe/PayPal webhooks → Payments table
- Mailchimp/Meta Ads sync → Marketing table
- CSV importers for legacy data
