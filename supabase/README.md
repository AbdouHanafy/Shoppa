# Supabase Setup

This folder contains the Shoppa database schema.

## Files

- `schema.sql`: readable full schema for SQL editor usage
- `migrations/0001_initial_schema.sql`: migration-ready copy of the initial schema

## Apply With Supabase SQL Editor

1. Open your Supabase project.
2. Go to SQL Editor.
3. Paste the content of `schema.sql`.
4. Run the query.

## Required `.env.local`

Create `.env.local` at the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

After this, `/register`, `/login`, and `/forgot-password` can use Supabase Auth.

## Optional CLI Flow

If Supabase CLI is installed and linked:

```bash
supabase link --project-ref your-project-ref
supabase db push
```
