# Latent Data Solutions

Production-style full-stack portfolio and demo platform for a data analyst / Power Platform consultancy. The app includes:

- Public marketing pages for services, projects, and contact
- A live data demo lab with CSV, JSON, YAML, and XLSX parsing
- AI-assisted insight generation with Anthropic Claude
- Credentials and Google authentication with NextAuth
- Prisma + PostgreSQL persistence for contacts and saved demo sessions
- Protected client dashboard and admin views

## Quick Start

1. Install dependencies:

```bash
npm install
```

2. Copy the env template:

```bash
cp .env.example .env.local
```

3. Configure Prisma and run the initial migration:

```bash
npx prisma migrate dev --name init
npm run db:seed
```

4. Start the app:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Guides

- Database setup: `DATABASE_SETUP.md`
- Hosting and deployment: `HOSTING_GUIDE.md`

## Suggested Production Stack

- Frontend and API hosting: Vercel
- Database: Supabase Postgres
- Auth: NextAuth v5 + Prisma adapter
- Emails: Resend
- AI insights: Anthropic API
