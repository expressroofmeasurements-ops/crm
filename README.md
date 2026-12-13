# EstateFlow Real Estate Marketing CRM

A Next.js CRM for property marketing teams: leads, listings, campaign tracking, and follow-up workflows.

## Stack
- Next.js 15 / React 19
- Supabase Auth + PostgreSQL
- Row Level Security: every record is scoped to its owner

## Configure
Set these Vercel environment variables for Production, Preview, and Development:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` (Supabase publishable key; never use a service-role key in the browser)

The SQL migration has been applied to the connected Supabase project. New tables: `leads`, `properties`, `campaigns`, `activities`. RLS is enabled and authenticated users can access only rows they own.

## Local development
```bash
npm install
npm run dev
```

Without Supabase environment variables, the UI opens in demo mode. Demo changes are in-memory only. Configure the variables to enable authentication and persistent, per-user records.
