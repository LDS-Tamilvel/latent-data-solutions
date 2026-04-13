# Hosting Guide

The cleanest deployment path for this codebase is Vercel + Supabase.

Official references:

- Vercel Next.js overview: https://vercel.com/docs/concepts/next.js/overview
- Vercel environment variables: https://vercel.com/docs/environment-variables
- Google OAuth redirect URI rules: https://developers.google.com/identity/protocols/oauth2/web-server
- Next.js security advisory for 14.x: https://nextjs.org/blog/security-update-2025-12-11

## Recommended architecture

- Vercel hosts the Next.js frontend and API routes
- Supabase hosts PostgreSQL
- Resend handles outbound email
- Anthropic provides AI insights

## 1. Prepare production environment variables

Set every variable from `.env.example` in your hosting dashboard.

Critical values:

- `NEXT_PUBLIC_URL`
- `NEXTAUTH_URL`
- `NEXTAUTH_SECRET`
- `DATABASE_URL`
- `DIRECT_URL`
- `ANTHROPIC_API_KEY`
- `RESEND_API_KEY`

## 2. Deploy to Vercel

1. Push this project to GitHub.
2. Import the repository into Vercel.
3. Add the environment variables for Production, Preview, and Development.
4. Deploy.

Note:

- Vercel documents that environment variable changes apply to new deployments, so redeploy after updating any secret.

## 3. Run database migrations in production

The `build` script already runs `prisma migrate deploy && next build`.

## 4. Configure Google OAuth

Add these redirect URIs to Google Cloud:

- `http://localhost:3000/api/auth/callback/google`
- `https://your-domain.com/api/auth/callback/google`

Google requires the redirect URI to match exactly, including scheme, host, path, and trailing slash behavior.

## 5. Attach a custom domain

Once the first deployment succeeds, connect your production domain in Vercel and update:

```env
NEXT_PUBLIC_URL=https://your-domain.com
NEXTAUTH_URL=https://your-domain.com
```

## 6. Production checklist

- Set a strong `NEXTAUTH_SECRET`
- Replace the seeded admin password
- Verify contact emails from Resend
- Confirm Supabase allows your production origin
- Test login, contact form, demo saves, and admin access
- Keep Next.js on a patched release line. This project is pinned to `14.2.35` because Next.js lists that as the patched 14.x version for the December 11, 2025 App Router security advisory.
