-- Shelfie: initial schema (run in Supabase SQL Editor or via CLI)
-- Enable UUID extension
create extension if not exists "pgcrypto";

-- Profiles mirror auth users (app "users")
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text,
  username text,
  avatar_url text,
  created_at timestamptz not null default now()
);

create table public.books (
  id uuid primary key default gen_random_uuid(),
  google_books_id text unique,
  title text not null,
  author text not null default '',
  cover_url text,
  page_count integer,
  dominant_color text,
  created_at timestamptz not null default now()
);

create type public.read_status as enum ('read', 'reading', 'want');

create table public.user_books (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  book_id uuid not null references public.books (id) on delete cascade,
  status public.read_status not null default 'want',
  shelf_position integer not null default 0,
  spine_color_override text,
  added_at timestamptz not null default now(),
  unique (user_id, book_id)
);

create index user_books_user_status_position_idx on public.user_books (user_id, status, shelf_position);

create table public.reading_sessions (
  id uuid primary key default gen_random_uuid(),
  user_book_id uuid not null references public.user_books (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  pages_read integer not null default 0 check (pages_read >= 0),
  duration_minutes integer not null default 0 check (duration_minutes >= 0),
  read_date date not null default (timezone ('utc', now()))::date
);

create index reading_sessions_user_date_idx on public.reading_sessions (user_id, read_date desc);

create table public.streaks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references public.profiles (id) on delete cascade,
  current_streak integer not null default 0 check (current_streak >= 0),
  longest_streak integer not null default 0 check (longest_streak >= 0),
  last_read_date date
);

-- Auto-create profile + streak on signup
create or replace function public.handle_new_user ()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, username, avatar_url)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'name', split_part(new.email, '@', 1)),
    new.raw_user_meta_data ->> 'avatar_url'
  );
  insert into public.streaks (user_id, current_streak, longest_streak)
  values (new.id, 0, 0);
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.books enable row level security;
alter table public.user_books enable row level security;
alter table public.reading_sessions enable row level security;
alter table public.streaks enable row level security;

-- Profiles
create policy "profiles_select_own" on public.profiles
  for select using (auth.uid () = id);
create policy "profiles_update_own" on public.profiles
  for update using (auth.uid () = id);

-- Books: shared catalog
create policy "books_select_authenticated" on public.books
  for select to authenticated using (true);
create policy "books_insert_authenticated" on public.books
  for insert to authenticated with check (true);
create policy "books_update_authenticated" on public.books
  for update to authenticated using (true)
  with check (true);

-- User books
create policy "user_books_select_own" on public.user_books
  for select using (auth.uid () = user_id);
create policy "user_books_insert_own" on public.user_books
  for insert with check (auth.uid () = user_id);
create policy "user_books_update_own" on public.user_books
  for update using (auth.uid () = user_id);
create policy "user_books_delete_own" on public.user_books
  for delete using (auth.uid () = user_id);

-- Reading sessions
create policy "reading_sessions_select_own" on public.reading_sessions
  for select using (auth.uid () = user_id);
create policy "reading_sessions_insert_own" on public.reading_sessions
  for insert with check (auth.uid () = user_id);

-- Streaks
create policy "streaks_select_own" on public.streaks
  for select using (auth.uid () = user_id);
create policy "streaks_update_own" on public.streaks
  for update using (auth.uid () = user_id);

-- Covers bucket (manual uploads)
insert into storage.buckets (id, name, public)
  values ('covers', 'covers', true)
on conflict (id) do nothing;

create policy "covers_public_read" on storage.objects
  for select using (bucket_id = 'covers');
create policy "covers_authenticated_upload" on storage.objects
  for insert to authenticated with check (bucket_id = 'covers' and auth.uid () is not null);
create policy "covers_owner_update" on storage.objects
  for update to authenticated using (bucket_id = 'covers');
create policy "covers_owner_delete" on storage.objects
  for delete to authenticated using (bucket_id = 'covers');
