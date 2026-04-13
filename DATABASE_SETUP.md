# Database Setup Guide

This project is designed for Supabase Postgres with Prisma.

Official references:

- Supabase Prisma guide: https://supabase.com/docs/guides/database/prisma
- Supabase connection methods: https://supabase.com/docs/guides/database/connecting-to-postgres
- Supabase Prisma troubleshooting: https://supabase.com/docs/guides/database/prisma/prisma-troubleshooting

## 1. Create the database

1. Create a new Supabase project.
2. Pick the region closest to your users.
3. Save the generated database password securely.

## 2. Copy the connection strings

In Supabase:

1. Open `Project Settings -> Database`.
2. Copy the pooled connection string into `DATABASE_URL`.
3. Copy the direct connection string into `DIRECT_URL`.

Recommended for this Next.js deployment model:

- `DATABASE_URL`: Supavisor transaction mode for application traffic on port `6543`
- `DIRECT_URL`: direct connection for Prisma migrations on port `5432`

Recommended pattern:

```env
DATABASE_URL="postgresql://postgres:[PASSWORD]@[HOST]:6543/postgres?pgbouncer=true&connection_limit=1"
DIRECT_URL="postgresql://postgres:[PASSWORD]@[HOST]:5432/postgres"
```

Why this split:

- Supabase recommends a transaction pooler for temporary or serverless workloads.
- Their Prisma troubleshooting guide recommends adding `pgbouncer=true` when using pooled connections to avoid prepared statement issues.

## 3. Configure environment variables

Copy `.env.example` to `.env.local`, then fill in `DATABASE_URL`, `DIRECT_URL`, and `NEXTAUTH_SECRET`.

## 4. Run Prisma

```bash
npm install
npx prisma generate
npx prisma migrate dev --name init
```

## 5. Seed the admin user

```bash
npm run db:seed
```

Default seeded admin:

- Email: `admin@latentdata.com`
- Password: `admin123_changeme`

Change that password immediately after first sign-in.

## 6. Optional Supabase RLS

If you want database-level policies in addition to app-level authorization, apply the SQL in `SUPABASE_RLS.sql` from the Supabase SQL editor after migrations run.

## 7. Verify the schema

```bash
npm run studio
```

You should see tables for users, sessions, accounts, contacts, demo sessions, AI usage logs, and page views.
