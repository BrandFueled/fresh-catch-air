-- Fresh Catch Air cloud saves. Run once in the "Poke Rip" Supabase project (SQL Editor).
-- Safe to run again. It only adds one new table and does not touch any POKE RIP data.

create table if not exists public.fca_saves (
  user_id    uuid primary key references auth.users(id) on delete cascade,
  username   text,
  data       jsonb not null,
  rev        integer not null default 1,
  tag        text,
  prev       jsonb,                       -- last bigger save, in case something ever goes backwards
  updated_at timestamptz not null default now(),
  constraint fca_saves_size check (octet_length(data::text) < 200000)
);

alter table public.fca_saves enable row level security;
revoke all on public.fca_saves from anon, authenticated;
grant select, insert, update on public.fca_saves to authenticated;

-- each player can only see and change their own save
drop policy if exists fca_read on public.fca_saves;
create policy fca_read on public.fca_saves for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists fca_add on public.fca_saves;
create policy fca_add on public.fca_saves for insert to authenticated with check ((select auth.uid()) = user_id);
drop policy if exists fca_change on public.fca_saves;
create policy fca_change on public.fca_saves for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

create or replace function public.fca_guard() returns trigger language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  new.prev := old.prev;
  if coalesce(old.data->>'n', '0') ~ '^\d{1,9}$' and coalesce(new.data->>'n', '0') ~ '^\d{1,9}$'
     and coalesce(new.data->>'n', '0')::int < coalesce(old.data->>'n', '0')::int then
    new.prev := old.data;
  end if;
  return new;
end $$;
drop trigger if exists fca_guard on public.fca_saves;
create trigger fca_guard before update on public.fca_saves for each row execute function public.fca_guard();

select 'Fresh Catch Air is ready' as status;
