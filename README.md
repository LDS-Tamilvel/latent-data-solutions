# Latent Data Solutions Academy

Elegant full-stack academy website for Latent Data Solutions with:

- Corporate public website for programs, labs, certification, and admissions
- Student authentication with manual sign-up plus Google and GitHub OAuth
- SQL Server-backed persistence using Prisma
- Practice-lab history, student dashboard, and admin operations dashboard
- Seeded admin account and seeded learning tracks for SQL, Excel, Python, and AI

## Quick Start

1. Install dependencies:

```bash
npm install
```

2. Copy the environment template and fill in your values:

```bash
copy .env.example .env.local
```

3. Push the schema to SQL Server and seed the academy data:

```bash
npm run db:push
npm run db:seed
```

4. Start the app:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Default Admin

- Email: `admin@latentdata.com`
- Password: `LDS_Admin@2026`

Change both through environment variables before production use:

- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`

## Database

The project is configured for Microsoft SQL Server / SQL Express through Prisma using the `sqlserver` provider.

Example local connection string from the Prisma SQL Server docs pattern:

```env
DATABASE_URL="sqlserver://tamilvel-b\\sqlexpress;database=LatentDataSolutions;integratedSecurity=true;trustServerCertificate=true;"
```

## Deployment Notes

- GitHub is the source-control home for this project.
- GitHub Pages alone cannot run this app because login, OAuth callbacks, Prisma, and SQL Server access need a server runtime.
- For production, deploy from GitHub to Vercel, Azure App Service, Render, or a Windows server running Node.js.
- If you must keep SQL Server local, self-host the app on infrastructure that can reach `tamilvel-b\sqlexpress`.

## Guides

- Database setup: `DATABASE_SETUP.md`
- Hosting notes: `HOSTING_GUIDE.md`
