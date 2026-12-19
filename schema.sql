-- Run once in a new Supabase project.
begin;
create table public.courses (
  id text primary key, title text not null
);
create table public.lessons (
  id text primary key, course_id text not null references public.courses,
  position integer not null check(position between 1 and 10),
  title text not null, body text not null, examples jsonb not null,
  unique(course_id,position)
);
create table public.questions (
  id text primary key, lesson_id text not null unique references public.lessons,
  prompt text not null, answers text[] not null check(cardinality(answers)=4),
  correct integer not null check(correct between 0 and 3),
  is_published boolean not null default true
);
create table public.user_progress (
  user_id uuid not null references auth.users on delete cascade,
  lesson_id text not null references public.lessons,
  completed_at timestamptz not null default now(),
  primary key(user_id,lesson_id)
);
alter table public.courses enable row level security;
alter table public.lessons enable row level security;
alter table public.questions enable row level security;
alter table public.user_progress enable row level security;
revoke all on public.courses,public.lessons,public.questions,public.user_progress from anon,authenticated;
grant select on public.courses,public.lessons,public.questions to anon,authenticated;
grant select,insert on public.user_progress to authenticated;
create policy course_read on public.courses for select using(true);
create policy lesson_read on public.lessons for select using(true);
create policy quiz_read on public.questions for select using(is_published);
create policy own_read on public.user_progress for select to authenticated using((select auth.uid())=user_id);
create policy own_insert on public.user_progress for insert to authenticated with check((select auth.uid())=user_id);
commit;
