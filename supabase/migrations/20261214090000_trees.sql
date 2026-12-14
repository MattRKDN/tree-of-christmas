create table public.trees (
  id uuid primary key default gen_random_uuid(),
  maker text not null check (char_length(maker) between 1 and 14),
  design jsonb not null check (char_length(design::text) < 700000),
  thumb text not null check (char_length(thumb) < 150000),
  created_at timestamptz not null default now()
);

create index trees_created_at_idx on public.trees (created_at desc);

alter table public.trees enable row level security;

revoke all on public.trees from anon;
revoke all on public.trees from authenticated;
grant select, insert, delete on public.trees to authenticated;

create function public.is_family() returns boolean
language sql
stable
set search_path = ''
as $$
  select coalesce((select auth.jwt()) ->> 'email', '') = 'family@tree-of-christmas.test'
$$;

create policy trees_family_select on public.trees
  for select to authenticated
  using ((select public.is_family()));

create policy trees_family_insert on public.trees
  for insert to authenticated
  with check ((select public.is_family()));

create policy trees_family_delete on public.trees
  for delete to authenticated
  using ((select public.is_family()));
