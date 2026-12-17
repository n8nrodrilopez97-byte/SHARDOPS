-- SHARDOPS - Migracion inicial: perfiles y proyectos MU Online
-- Compatible con PostgreSQL 15+ (ADR-007). Usa Supabase Auth y Row Level Security.

create extension if not exists pgcrypto;

-- Funcion generica para mantener updated_at
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = timezone('utc'::text, now());
  return new;
end;
$$;

-- Perfiles vinculados 1:1 a auth.users
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text check (
    display_name is null or char_length(trim(display_name)) between 1 and 120
  ),
  created_at timestamptz not null default timezone('utc'::text, now()),
  updated_at timestamptz not null default timezone('utc'::text, now())
);

-- Proyectos: el esquema permite multiples proyectos por usuario.
-- El limite de un proyecto por cuenta del MVP se aplica en la aplicacion.
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  name text not null check (char_length(trim(name)) between 2 and 120),
  slug text not null check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  game text not null default 'MU Online' check (char_length(trim(game)) between 1 and 80),
  description text not null default '' check (char_length(description) <= 2000),
  status text not null default 'ideacion' check (
    status in (
      'ideacion',
      'validacion',
      'planificacion',
      'desarrollo',
      'preparacion',
      'lanzamiento',
      'operacion'
    )
  ),
  created_at timestamptz not null default timezone('utc'::text, now()),
  updated_at timestamptz not null default timezone('utc'::text, now()),
  constraint projects_owner_slug_unique unique (owner_id, slug)
);

create index if not exists projects_owner_id_idx
  on public.projects (owner_id);

create index if not exists projects_owner_updated_at_idx
  on public.projects (owner_id, updated_at desc);

-- Triggers updated_at
drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

drop trigger if exists projects_set_updated_at on public.projects;
create trigger projects_set_updated_at
  before update on public.projects
  for each row execute function public.set_updated_at();

-- Crear perfil automaticamente cuando se registra un usuario en Supabase Auth
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name)
  values (
    new.id,
    nullif(
      left(
        trim(
          coalesce(
            new.raw_user_meta_data ->> 'display_name',
            split_part(coalesce(new.email, ''), '@', 1)
          )
        ),
        120
      ),
      ''
    )
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Backfill de perfiles para usuarios de Auth existentes
insert into public.profiles (id, display_name)
select
  u.id,
  nullif(
    left(
      trim(
        coalesce(
          u.raw_user_meta_data ->> 'display_name',
          split_part(coalesce(u.email, ''), '@', 1)
        )
      ),
      120
    ),
    ''
  )
from auth.users u
on conflict (id) do nothing;

-- Row Level Security
alter table public.profiles enable row level security;
alter table public.projects enable row level security;

-- Explicito: sin acceso anonimo; authenticated solo con los privilegios
-- necesarios y siempre sujeto a las politicas RLS.
revoke all on public.profiles from anon, authenticated;
revoke all on public.projects from anon, authenticated;

-- Las funciones de trigger no deben poder invocarse directamente por la API.
revoke all on function public.set_updated_at() from public, anon, authenticated;
revoke all on function public.handle_new_user() from public, anon, authenticated;

grant select, insert, update on public.profiles to authenticated;
grant select, insert, update, delete on public.projects to authenticated;

-- Politicas de profiles: cada usuario solo su propio perfil
drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own"
  on public.profiles
  for select
  to authenticated
  using (auth.uid() = id);

drop policy if exists "profiles_insert_own" on public.profiles;
create policy "profiles_insert_own"
  on public.profiles
  for insert
  to authenticated
  with check (auth.uid() = id);

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own"
  on public.profiles
  for update
  to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Politicas de projects: cada usuario solo sus propios proyectos (CRUD completo)
drop policy if exists "projects_select_own" on public.projects;
create policy "projects_select_own"
  on public.projects
  for select
  to authenticated
  using (auth.uid() = owner_id);

drop policy if exists "projects_insert_own" on public.projects;
create policy "projects_insert_own"
  on public.projects
  for insert
  to authenticated
  with check (auth.uid() = owner_id);

drop policy if exists "projects_update_own" on public.projects;
create policy "projects_update_own"
  on public.projects
  for update
  to authenticated
  using (auth.uid() = owner_id)
  with check (auth.uid() = owner_id);

drop policy if exists "projects_delete_own" on public.projects;
create policy "projects_delete_own"
  on public.projects
  for delete
  to authenticated
  using (auth.uid() = owner_id);
