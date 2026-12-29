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

-- comments from the pause menu. The game can add one but can never read, change or delete them.
-- Read them here in Supabase: Table Editor, fca_comments. Tick "done" when you have handled one.
create table if not exists public.fca_comments (
  id         uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name       text check (name is null or char_length(name) <= 40),
  body       text not null check (char_length(btrim(body)) between 1 and 1000),
  info       jsonb not null default '{}'::jsonb check (octet_length(info::text) < 1000),
  done       boolean not null default false
);
alter table public.fca_comments enable row level security;
revoke all on public.fca_comments from anon, authenticated;
grant insert (id, name, body, info) on public.fca_comments to anon, authenticated;
drop policy if exists fca_comment_add on public.fca_comments;
create policy fca_comment_add on public.fca_comments for insert to anon, authenticated with check (done = false);

create or replace function public.fca_comment_guard() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if (select count(*) from public.fca_comments where created_at > now() - interval '1 hour') >= 40 then
    raise exception 'Too many comments right now. Try again later.';
  end if;
  new.created_at := now();
  return new;
end $$;
revoke all on function public.fca_comment_guard() from public, anon, authenticated;
drop trigger if exists fca_comment_guard on public.fca_comments;
create trigger fca_comment_guard before insert on public.fca_comments for each row execute function public.fca_comment_guard();
