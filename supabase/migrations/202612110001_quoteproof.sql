create table public.quote_snapshots (
  owner_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  id uuid not null,
  created_at timestamptz not null default now(),
  comparison jsonb not null check (jsonb_typeof(comparison) = 'object'),
  primary key (owner_id, id)
);

alter table public.quote_snapshots enable row level security;
revoke all on public.quote_snapshots from anon, authenticated;
grant select, insert on public.quote_snapshots to authenticated;

create policy "Read own snapshots" on public.quote_snapshots
  for select to authenticated using ((select auth.uid()) = owner_id);
create policy "Save own snapshots" on public.quote_snapshots
  for insert to authenticated with check ((select auth.uid()) = owner_id);
