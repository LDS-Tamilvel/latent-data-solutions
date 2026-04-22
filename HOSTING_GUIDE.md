# Hosting Guide

## Important Constraint

This is a full-stack Next.js app with:

- NextAuth authentication
- OAuth callbacks
- Prisma server queries
- SQL Server persistence

Because of that, GitHub Pages is not enough for the complete product. GitHub Pages can only host a static brochure site.

## Recommended Setup

Use GitHub for source control, then deploy the app from the repository to one of these:

- Vercel
- Azure App Service
- Render
- A Windows VPS / server running Node.js

## Best Fit for Your Requirement

Because you want data stored in `tamilvel-b\sqlexpress`, the most direct options are:

1. Local or Windows-server hosting where the Node app can access that SQL Server instance
2. Move production data to Azure SQL / SQL Server on a reachable host, then deploy the app from GitHub to Vercel or Azure App Service

## Environment Variables

Set every value from `.env.example` in your hosting platform.

Most important:

- `DATABASE_URL`
- `NEXTAUTH_URL`
- `NEXTAUTH_SECRET`
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`
- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`
- `GITHUB_CLIENT_ID`
- `GITHUB_CLIENT_SECRET`

## Build Commands

Install:

```bash
npm install
```

Build:

```bash
npm run build
```

Database bootstrap:

```bash
npm run db:push
npm run db:seed
```

## GitHub Flow

Recommended flow:

1. Keep the code in GitHub.
2. Connect the repository to your hosting provider.
3. Configure environment variables in the hosting dashboard.
4. Run schema push and seed against the target SQL Server database.

## If You Need a Static GitHub Pages Version

You can create a second lightweight static marketing site later, but it would not include:

- login
- sign-up
- admin dashboard
- local SQL Server integration
- OAuth
