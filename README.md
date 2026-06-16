# Student Portal Dashboard

A premium-feeling student dashboard built for the frontend intern assignment using Next.js App Router, Supabase, Tailwind CSS, and Framer Motion.

## Stack

- Next.js 15 with App Router
- TypeScript
- Tailwind CSS 4
- Framer Motion
- Supabase
- Lucide React

## Architecture choices

- Server data fetching lives in [`lib/supabase/queries.ts`](/C:/Users/chall/OneDrive/Documents/student%20portal%20internship/lib/supabase/queries.ts) and is called directly from the server route in [`app/dashboard/page.tsx`](/C:/Users/chall/OneDrive/Documents/student%20portal%20internship/app/dashboard/page.tsx).
- The dashboard UI is split into reusable semantic sections for the sidebar, hero tile, course cards, activity tile, mobile nav, and skeleton states.
- Framer Motion is isolated to client components so the data layer stays server-rendered.
- Hover effects and entrance animations rely on `transform` and `opacity` to avoid layout shifts.

## Local setup

1. Install dependencies:

```bash
npm install
```

2. Copy `.env.example` to `.env.local` and add your Supabase values:

```env
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

3. Create and seed the `courses` table:

```sql
create extension if not exists pgcrypto;

create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  progress integer not null check (progress >= 0 and progress <= 100),
  icon_name text not null,
  created_at timestamp with time zone default now()
);

insert into public.courses (title, progress, icon_name)
values
  ('Advanced React Patterns', 75, 'Atom'),
  ('System Design', 60, 'Network'),
  ('Next.js Mastery', 90, 'Globe'),
  ('Database Engineering', 45, 'Database');
```

4. Start the app:

```bash
npm run dev
```

## Notes

- If you enable Row Level Security, add a `SELECT` policy for public reads or replace the anon key setup with a server-only secret strategy.
- The activity tile is intentionally mocked because only course data is required from Supabase in the brief.
- The root route redirects to `/dashboard` for a clean assignment entry point.
