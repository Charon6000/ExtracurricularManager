create table if not exists public.conversation_threads (
  id uuid primary key default gen_random_uuid(),
  parent_id uuid not null references public.profiles(id) on delete cascade,
  volunteer_id uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.conversation_messages (
  id uuid primary key default gen_random_uuid(),
  thread_id uuid not null references public.conversation_threads(id) on delete cascade,
  sender_id uuid not null references public.profiles(id) on delete cascade,
  body text not null,
  created_at timestamptz not null default now()
);

alter table public.conversation_threads enable row level security;
alter table public.conversation_messages enable row level security;

create or replace function public.is_superadmin(_uid uuid)
returns boolean
language sql
stable
as $$
  select exists(
    select 1
    from public.profiles p
    where p.id = _uid and p.role in ('superadmin', 'admin')
  );
$$;

create or replace function public.set_conversation_threads_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_conversation_threads_set_updated_at on public.conversation_threads;
create trigger trg_conversation_threads_set_updated_at
before update on public.conversation_threads
for each row execute function public.set_conversation_threads_updated_at();

create or replace function public.bump_thread_updated_at_from_message()
returns trigger
language plpgsql
as $$
begin
  update public.conversation_threads
  set updated_at = now()
  where id = new.thread_id;
  return new;
end;
$$;

drop trigger if exists trg_conversation_messages_bump_thread on public.conversation_messages;
create trigger trg_conversation_messages_bump_thread
after insert on public.conversation_messages
for each row execute function public.bump_thread_updated_at_from_message();

create unique index if not exists conversation_threads_parent_org_unique_idx
  on public.conversation_threads(parent_id)
  where volunteer_id is null;

create unique index if not exists conversation_threads_parent_volunteer_unique_idx
  on public.conversation_threads(parent_id, volunteer_id)
  where volunteer_id is not null;

create index if not exists conversation_threads_parent_idx on public.conversation_threads(parent_id);
create index if not exists conversation_threads_volunteer_idx on public.conversation_threads(volunteer_id);
create index if not exists conversation_messages_thread_created_idx on public.conversation_messages(thread_id, created_at);

create policy "threads_select_for_participants"
on public.conversation_threads
for select
using (
  auth.uid() = parent_id
  or auth.uid() = volunteer_id
  or public.is_superadmin(auth.uid())
);

create policy "threads_insert_for_parent_or_superadmin"
on public.conversation_threads
for insert
with check (
  (auth.uid() = parent_id and (
    volunteer_id is null
    or exists (
      select 1
      from public.profiles v
      where v.id = volunteer_id and v.role = 'volunteer'
    )
  ))
  or public.is_superadmin(auth.uid())
);

create policy "threads_update_for_participants"
on public.conversation_threads
for update
using (
  auth.uid() = parent_id
  or auth.uid() = volunteer_id
  or public.is_superadmin(auth.uid())
)
with check (
  auth.uid() = parent_id
  or auth.uid() = volunteer_id
  or public.is_superadmin(auth.uid())
);

create policy "messages_select_for_participants"
on public.conversation_messages
for select
using (
  exists (
    select 1
    from public.conversation_threads t
    where t.id = thread_id
      and (
        t.parent_id = auth.uid()
        or t.volunteer_id = auth.uid()
        or public.is_superadmin(auth.uid())
      )
  )
);

create policy "messages_insert_for_participants"
on public.conversation_messages
for insert
with check (
  auth.uid() = sender_id
  and exists (
    select 1
    from public.conversation_threads t
    where t.id = thread_id
      and (
        t.parent_id = auth.uid()
        or t.volunteer_id = auth.uid()
        or public.is_superadmin(auth.uid())
      )
  )
);

create policy "messages_delete_for_superadmin"
on public.conversation_messages
for delete
using (public.is_superadmin(auth.uid()));
