\set ON_ERROR_STOP on

create role anon;
create role authenticated;
create schema auth;
create table auth.users (id uuid primary key);
create function auth.uid() returns uuid language sql stable as
$$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
grant usage on schema auth to authenticated;

\ir ../supabase/migrations/202612110001_quoteproof.sql

insert into auth.users values
  ('00000000-0000-4000-8000-000000000001'),
  ('00000000-0000-4000-8000-000000000002');

set role authenticated;
set request.jwt.claim.sub = '00000000-0000-4000-8000-000000000001';
insert into public.quote_snapshots (id, comparison)
values ('11111111-0000-4000-8000-000000000001', '{"example":1}');
insert into public.quote_snapshots (id, comparison)
values ('11111111-0000-4000-8000-000000000001', '{"example":2}')
on conflict (owner_id, id) do nothing;

do $$ begin
  if (select count(*) from public.quote_snapshots) <> 1 or
     (select comparison->>'example' from public.quote_snapshots) <> '1' then
     raise exception 'Replay changed the first saved snapshot';
  end if;
end $$;

set request.jwt.claim.sub = '00000000-0000-4000-8000-000000000002';
do $$ begin
  if exists (select 1 from public.quote_snapshots) then
    raise exception 'Second account can see the first account’s snapshot';
  end if;
  begin
    insert into public.quote_snapshots (owner_id, id, comparison) values
    ('00000000-0000-4000-8000-000000000001', '11111111-0000-4000-8000-000000000002', '{}');
    raise exception 'Second account can write as the first account';
  exception when insufficient_privilege then
    null;
  end;
end $$;

set role anon;
do $$ begin
  begin
    perform 1 from public.quote_snapshots;
    raise exception 'Signed-out accounts can read snapshots';
  exception when insufficient_privilege then
    null;
  end;
end $$;
