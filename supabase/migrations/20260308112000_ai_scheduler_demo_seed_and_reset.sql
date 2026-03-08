create or replace function public.reset_month_schedule(
  _month_start date,
  _month_end date,
  _clear_runs boolean default true
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  deleted_sessions integer := 0;
  deleted_run_issues integer := 0;
  deleted_runs integer := 0;
begin
  delete from public.class_sessions
  where date >= _month_start
    and date <= _month_end;
  get diagnostics deleted_sessions = row_count;

  if _clear_runs then
    with runs_to_delete as (
      select id
      from public.ai_schedule_runs
      where month_start = _month_start
        and month_end = _month_end
    )
    delete from public.ai_schedule_run_issues i
    using runs_to_delete r
    where i.run_id = r.id;
    get diagnostics deleted_run_issues = row_count;

    delete from public.ai_schedule_runs
    where month_start = _month_start
      and month_end = _month_end;
    get diagnostics deleted_runs = row_count;
  end if;

  return jsonb_build_object(
    'deleted_sessions', deleted_sessions,
    'deleted_run_issues', deleted_run_issues,
    'deleted_runs', deleted_runs,
    'month_start', _month_start,
    'month_end', _month_end
  );
end;
$$;

grant execute on function public.reset_month_schedule(date, date, boolean) to authenticated;

-- Demo seed: create predictable availability windows for all volunteers if missing.
insert into public.volunteer_availability (volunteer_id, weekday, start_time, end_time, active)
select p.id, d.weekday, d.start_time::time, d.end_time::time, true
from public.profiles p
cross join (
  values
    (1, '14:00', '18:00'),
    (2, '14:00', '18:00'),
    (3, '14:00', '18:00'),
    (4, '14:00', '18:00'),
    (5, '14:00', '18:00')
) as d(weekday, start_time, end_time)
where p.role = 'volunteer'
  and not exists (
    select 1
    from public.volunteer_availability va
    where va.volunteer_id = p.id
      and va.weekday = d.weekday
      and va.start_time = d.start_time::time
      and va.end_time = d.end_time::time
  );

-- Demo org blocks in the current month for presentation (small, non-overwhelming).
with month_bounds as (
  select date_trunc('month', now())::date as month_start
), admin_user as (
  select id
  from public.profiles
  where role in ('superadmin', 'admin')
  order by created_at nulls last, id
  limit 1
), demo_blocks as (
  select
    (month_start + interval '9 day' + time '15:00')::timestamptz as start_at,
    (month_start + interval '9 day' + time '16:30')::timestamptz as end_at,
    'Demo: zebranie kadry'::text as reason
  from month_bounds
  union all
  select
    (month_start + interval '16 day' + time '14:30')::timestamptz,
    (month_start + interval '16 day' + time '15:30')::timestamptz,
    'Demo: wydarzenie szkolne'::text
  from month_bounds
)
insert into public.org_calendar_blocks (start_at, end_at, reason, created_by)
select b.start_at, b.end_at, b.reason, a.id
from demo_blocks b
left join admin_user a on true
where not exists (
  select 1
  from public.org_calendar_blocks ob
  where ob.start_at = b.start_at
    and ob.end_at = b.end_at
    and ob.reason = b.reason
);
