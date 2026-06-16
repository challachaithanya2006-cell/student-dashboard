# Student Portal Dashboard

This project was created as part of a frontend internship assignment.

The goal was to build a responsive student dashboard with a modern UI and integrate dynamic data using Supabase.

## Technologies Used

* Next.js (App Router)
* TypeScript
* Tailwind CSS
* Framer Motion
* Supabase
* Lucide React

## Features

* Responsive dashboard design
* Sidebar navigation
* Mobile bottom navigation
* Hero section with student information
* Course cards with dynamic data
* Activity section
* Loading and error states
* Simple animations

## Project Structure

* `app/` → application pages and routes
* `components/` → reusable UI components
* `lib/supabase/` → Supabase connection and queries
* `types/` → TypeScript types

## How to Run the Project

### 1. Install dependencies

```bash
npm install
```

### 2. Create `.env.local`

Add these variables:

```env
NEXT_PUBLIC_SUPABASE_URL=your_project_url

NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

### 3. Create the courses table in Supabase

```sql
create table courses (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  progress integer not null,
  icon_name text not null,
  created_at timestamp default now()
);
```

### 4. Add sample data

```sql
insert into courses
(title, progress, icon_name)

values

('Advanced React Patterns',75,'Code'),

('Next JS Fundamentals',60,'BookOpen'),

('UI Animation Mastery',85,'Sparkles'),

('Database Basics',40,'Database');
```

### 5. Run the project

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## Notes

* The dashboard is mobile responsive.
* Supabase is used for storing course data.
* The homepage redirects to `/dashboard`.
