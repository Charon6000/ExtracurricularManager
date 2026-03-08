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

create table if not exists public.org_calendar_blocks (
  id uuid primary key default gen_random_uuid(),
  start_at timestamptz not null,
  end_at timestamptz not null,
  reason text,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  constraint org_calendar_blocks_time_chk check (end_at > start_at)
);

create table if not exists public.volunteer_availability (
  id uuid primary key default gen_random_uuid(),
  volunteer_id uuid not null references public.profiles(id) on delete cascade,
  weekday smallint not null,
  start_time time not null,
  end_time time not null,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint volunteer_availability_weekday_chk check (weekday between 0 and 6),
  constraint volunteer_availability_time_chk check (end_time > start_time)
);

create unique index if not exists volunteer_availability_unique_window_idx
  on public.volunteer_availability(volunteer_id, weekday, start_time, end_time);

create table if not exists public.ai_schedule_runs (
  id uuid primary key default gen_random_uuid(),
  month_start date not null,
  month_end date not null,
  triggered_by uuid references public.profiles(id) on delete set null,
  status text not null,
  scheduled_count integer not null default 0,
  unscheduled_count integer not null default 0,
  request_payload jsonb not null default '{}'::jsonb,
  summary jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  constraint ai_schedule_runs_status_chk check (status in ('success', 'partial', 'failed'))
);

create table if not exists public.ai_schedule_run_issues (
  id bigserial primary key,
  run_id uuid not null references public.ai_schedule_runs(id) on delete cascade,
  class_id uuid references public.classes(id) on delete set null,
  week_start date,
  reason text not null,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists ai_schedule_run_issues_run_idx on public.ai_schedule_run_issues(run_id);
create index if not exists org_calendar_blocks_window_idx on public.org_calendar_blocks(start_at, end_at);
create index if not exists volunteer_availability_lookup_idx on public.volunteer_availability(volunteer_id, weekday) where active = true;

create or replace function public.set_volunteer_availability_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_volunteer_availability_set_updated_at on public.volunteer_availability;
create trigger trg_volunteer_availability_set_updated_at
before update on public.volunteer_availability
for each row execute function public.set_volunteer_availability_updated_at();

create or replace function public.replace_month_sessions(
  _month_start date,
  _month_end date,
  _sessions jsonb
)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  inserted_count integer := 0;
begin
  delete from public.class_sessions
  where date >= _month_start
    and date <= _month_end;

  if coalesce(jsonb_array_length(_sessions), 0) = 0 then
    return 0;
  end if;

  insert into public.class_sessions (class_id, date, time)
  select r.class_id, r.date, r.time
  from jsonb_to_recordset(_sessions) as r(class_id uuid, date date, time time);

  get diagnostics inserted_count = row_count;
  return inserted_count;
end;
$$;

alter function public.is_superadmin(uuid) set search_path = public;
alter function public.set_volunteer_availability_updated_at() set search_path = public;

alter table public.org_calendar_blocks enable row level security;
alter table public.volunteer_availability enable row level security;
alter table public.ai_schedule_runs enable row level security;
alter table public.ai_schedule_run_issues enable row level security;

drop policy if exists "org_calendar_blocks_admin_all" on public.org_calendar_blocks;
create policy "org_calendar_blocks_admin_all"
on public.org_calendar_blocks
for all
using (public.is_superadmin(auth.uid()))
with check (public.is_superadmin(auth.uid()));

drop policy if exists "volunteer_availability_admin_all" on public.volunteer_availability;
create policy "volunteer_availability_admin_all"
on public.volunteer_availability
for all
using (public.is_superadmin(auth.uid()))
with check (public.is_superadmin(auth.uid()));

drop policy if exists "ai_schedule_runs_admin_read" on public.ai_schedule_runs;
create policy "ai_schedule_runs_admin_read"
on public.ai_schedule_runs
for select
using (public.is_superadmin(auth.uid()));

drop policy if exists "ai_schedule_runs_admin_insert" on public.ai_schedule_runs;
create policy "ai_schedule_runs_admin_insert"
on public.ai_schedule_runs
for insert
with check (public.is_superadmin(auth.uid()));

drop policy if exists "ai_schedule_run_issues_admin_read" on public.ai_schedule_run_issues;
create policy "ai_schedule_run_issues_admin_read"
on public.ai_schedule_run_issues
for select
using (public.is_superadmin(auth.uid()));

grant execute on function public.replace_month_sessions(date, date, jsonb) to authenticated;
