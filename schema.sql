create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  telegram_id bigint unique not null,
  username text,
  display_name text,
  avatar_url text,
  created_at timestamptz default now()
);
create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade,
  caption text,
  media_path text,
  created_at timestamptz default now()
);
alter table public.profiles enable row level security;
alter table public.posts enable row level security;
-- Deliberately no broad public write policies. Add carefully scoped policies before enabling user-generated content.
