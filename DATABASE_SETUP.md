# Database Setup

This project now uses Microsoft SQL Server with Prisma.

## Target Instance

Your requested local SQL Server instance is:

```text
tamilvel-b\sqlexpress
```

## 1. Create or confirm the database

In SQL Server Management Studio, create a database named:

```text
LatentDataSolutions
```

## 2. Configure the connection string

Prisma's official SQL Server docs use JDBC-style connection strings. For a named instance with Windows authentication, use this format:

```env
DATABASE_URL="sqlserver://tamilvel-b\\sqlexpress;database=LatentDataSolutions;integratedSecurity=true;trustServerCertificate=true;"
```

If Windows authentication is not available in your setup, use a SQL login instead:

```env
DATABASE_URL="sqlserver://localhost:1433;database=LatentDataSolutions;user=sa;password=YOUR_PASSWORD;trustServerCertificate=true;"
```

## 3. Copy env values

Copy `.env.example` to `.env.local`, then set:

- `DATABASE_URL`
- `NEXTAUTH_SECRET`
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`
- `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` if using Google sign-in
- `GITHUB_CLIENT_ID` / `GITHUB_CLIENT_SECRET` if using GitHub sign-in

## 4. Push the schema

```bash
npm run db:push
```

## 5. Seed the admin and tracks

```bash
npm run db:seed
```

This creates:

- The admin user
- Four seeded academy tracks

## 6. Optional checks

Open Prisma Studio:

```bash
npm run studio
```

You should see tables for:

- `users`
- `accounts`
- `sessions`
- `verification_tokens`
- `tracks`
- `enrollments`
- `lab_submissions`
- `certificates`
- `enquiries`
- `ai_usage_logs`

## Notes

- SQL Server does not support Prisma `Json`, so structured lab payloads are stored as serialized strings.
- If you deploy publicly, the deployed app must be able to reach the SQL Server instance you configure.
