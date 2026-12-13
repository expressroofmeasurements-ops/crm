# EstateFlow CRM — Hyderabad

A Next.js 15 + React 19 real-estate marketing and property-sales CRM for Hyderabad and Telangana.

## Modules
- Lead capture and pipeline tracking (buyers, sellers, investors, tenants)
- Hyderabad inventory and property listings (apartments, villas, plots, commercial)
- Campaign tracking for Meta, Google, WhatsApp, email and property portals
- Follow-up queue, WhatsApp click-to-chat and site-visit workflow
- INR reporting and campaign spend/conversion metrics

## Authentication
Supabase Auth provides email/password authentication. The sign-in form accepts either the account email or the convenience username `Admin`, which maps to `expressroofmeasurements@gmail.com`. The alias is not a separate Supabase identity: an account must first be registered for that email, and its email confirmation requirements must be completed. The signup screen explicitly reports when confirmation is needed. Password recovery sends Supabase's password-reset email.

For a secure Super Admin, assign privileged role metadata only through a trusted server-side process or Supabase dashboard. Never trust client-provided role metadata as authorization. Database row-level security policies on CRM tables restrict each user's rows by `owner_id`.

## Environment variables (Vercel)
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Supabase publishable/anon key only. Never expose a service-role key in browser code.

Configure values for Production, Preview and Development. After changing environment variables, create a fresh deployment.

## Local
```bash
npm install
npm run dev
npm run build
```

Demo mode without the Supabase variables is for UI preview only; it does not persist CRM data.
