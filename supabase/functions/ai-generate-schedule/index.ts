import { createClient } from 'npm:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

type ClassRow = {
  id: string;
  name: string;
  volunteer_id: string | null;
  time: string | null;
  end_time: string | null;
  day_of_week: number | null;
  status: string | null;
};

type EnrollmentRow = {
  class_id: string;
  student_id: string;
  student: { volunteer_id: string | null }[] | null;
};

type AvailabilityRow = {
  volunteer_id: string;
  weekday: number;
  start_time: string;
  end_time: string;
  active: boolean;
};

type OrgBlockRow = {
  start_at: string;
  end_at: string;
};

type PlannedSession = {
  class_id: string;
  date: string;
  time: string;
};

type Issue = {
  class_id: string | null;
  week_start: string | null;
  reason: string;
  details: Record<string, unknown>;
};

type Interval = {
  start: number;
  end: number;
  day: string;
};

type Job = {
  classId: string;
  className: string;
  volunteerId: string;
  weekStart: string;
  preferredDay: number | null;
  preferredStartMin: number | null;
  durationMin: number;
  studentIds: string[];
};

type Candidate = {
  date: string;
  time: string;
  startTs: number;
  endTs: number;
  dayOfWeek: number;
  startMin: number;
};

const SLOT_STEP_MIN = 30;
const DEFAULT_DAY_START_MIN = 8 * 60;
const DEFAULT_DAY_END_MIN = 20 * 60;

function parseMonth(month: string): { monthStart: Date; monthEnd: Date } | null {
  if (!/^\d{4}-\d{2}$/.test(month)) return null;
  const [yearRaw, monthRaw] = month.split('-');
  const year = Number(yearRaw);
  const m = Number(monthRaw);
  if (!Number.isInteger(year) || !Number.isInteger(m) || m < 1 || m > 12) return null;

  const monthStart = new Date(Date.UTC(year, m - 1, 1));
  const monthEnd = new Date(Date.UTC(year, m, 0));
  return { monthStart, monthEnd };
}

function toYmdUtc(d: Date): string {
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function startOfWeekMondayUtc(date: Date): Date {
  const d = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
  const day = d.getUTCDay();
  const diff = day === 0 ? -6 : 1 - day;
  d.setUTCDate(d.getUTCDate() + diff);
  return d;
}

function monthWeeks(monthStart: Date, monthEnd: Date): string[] {
  const seen = new Set<string>();
  const cursor = new Date(monthStart);
  while (cursor <= monthEnd) {
    seen.add(toYmdUtc(startOfWeekMondayUtc(cursor)));
    cursor.setUTCDate(cursor.getUTCDate() + 1);
  }
  return Array.from(seen).sort();
}

function parseTimeToMin(raw: string | null): number | null {
  if (!raw) return null;
  const match = raw.match(/^(\d{2}):(\d{2})/);
  if (!match) return null;
  const hh = Number(match[1]);
  const mm = Number(match[2]);
  if (hh < 0 || hh > 23 || mm < 0 || mm > 59) return null;
  return hh * 60 + mm;
}

function toTimeStr(min: number): string {
  const hh = String(Math.floor(min / 60)).padStart(2, '0');
  const mm = String(min % 60).padStart(2, '0');
  return `${hh}:${mm}:00`;
}

function overlap(aStart: number, aEnd: number, bStart: number, bEnd: number): boolean {
  return aStart < bEnd && bStart < aEnd;
}

function minutesSinceMidnightUtc(ts: number): number {
  const d = new Date(ts);
  return d.getUTCHours() * 60 + d.getUTCMinutes();
}

function scheduleGapPenalty(existing: Interval[], day: string, newStart: number, newEnd: number): number {
  const sameDay = existing
    .filter((i) => i.day === day)
    .map((i) => ({ start: i.start, end: i.end }));

  if (sameDay.length === 0) return 0;

  const merged = [...sameDay, { start: newStart, end: newEnd }].sort((a, b) => a.start - b.start);
  let idle = 0;
  for (let i = 1; i < merged.length; i += 1) {
    const gap = merged[i].start - merged[i - 1].end;
    if (gap > 0) idle += gap;
  }
  return idle;
}

function weekDaysInMonth(weekStartYmd: string, monthStart: Date, monthEnd: Date): string[] {
  const [y, m, d] = weekStartYmd.split('-').map(Number);
  const start = new Date(Date.UTC(y, m - 1, d));
  const result: string[] = [];
  for (let i = 0; i < 7; i += 1) {
    const day = new Date(start);
    day.setUTCDate(start.getUTCDate() + i);
    if (day >= monthStart && day <= monthEnd) {
      result.push(toYmdUtc(day));
    }
  }
  return result;
}

function weekdayFromYmd(ymd: string): number {
  const [y, m, d] = ymd.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}

function buildCandidates(
  job: Job,
  monthStart: Date,
  monthEnd: Date,
  availByVolunteer: Map<string, AvailabilityRow[]>,
  orgBlocks: OrgBlockRow[],
): Candidate[] {
  const days = weekDaysInMonth(job.weekStart, monthStart, monthEnd);
  const availRows = availByVolunteer.get(job.volunteerId) || [];
  const blockRanges = orgBlocks.map((b) => ({ start: new Date(b.start_at).getTime(), end: new Date(b.end_at).getTime() }));

  const out: Candidate[] = [];

  for (const day of days) {
    const dayOfWeek = weekdayFromYmd(day);
    const dayAvail = availRows.filter((r) => r.active && r.weekday === dayOfWeek);
    const windows = dayAvail.length > 0
      ? dayAvail.map((r) => ({ startMin: parseTimeToMin(r.start_time) ?? DEFAULT_DAY_START_MIN, endMin: parseTimeToMin(r.end_time) ?? DEFAULT_DAY_END_MIN }))
      : [{ startMin: DEFAULT_DAY_START_MIN, endMin: DEFAULT_DAY_END_MIN }];

    for (const w of windows) {
      const latestStart = w.endMin - job.durationMin;
      for (let startMin = w.startMin; startMin <= latestStart; startMin += SLOT_STEP_MIN) {
        const time = toTimeStr(startMin);
        const startTs = new Date(`${day}T${time}Z`).getTime();
        const endTs = startTs + job.durationMin * 60_000;

        const blocked = blockRanges.some((b) => overlap(startTs, endTs, b.start, b.end));
        if (blocked) continue;

        out.push({ date: day, time, startTs, endTs, dayOfWeek, startMin });
      }
    }
  }

  return out;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  const authHeader = req.headers.get('Authorization') ?? '';

  if (!supabaseUrl || !serviceRoleKey) {
    return new Response(JSON.stringify({ error: 'Missing Supabase env vars' }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }

  const adminClient = createClient(supabaseUrl, serviceRoleKey);
  const bearerPrefix = 'Bearer ';
  const accessToken = authHeader.startsWith(bearerPrefix)
    ? authHeader.slice(bearerPrefix.length).trim()
    : '';

  console.log('[ai-generate-schedule] request', {
    method: req.method,
    hasAuthHeader: Boolean(authHeader),
    authHeaderPrefix: authHeader ? authHeader.slice(0, 20) : null,
    tokenLength: accessToken.length,
  });

  if (!accessToken) {
    console.warn('[ai-generate-schedule] missing_access_token');
    return new Response(JSON.stringify({ error: 'Missing or invalid auth token' }), {
      status: 401,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }

  let runId: string | null = null;

  try {
    const {
      data: { user: callerUser },
      error: callerError,
    } = await adminClient.auth.getUser(accessToken);

    console.log('[ai-generate-schedule] auth.getUser', {
      hasUser: Boolean(callerUser),
      callerError: callerError?.message || null,
    });

    if (callerError || !callerUser) {
      return new Response(JSON.stringify({ error: 'Unauthorized user' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const { data: callerProfile } = await adminClient
      .from('profiles')
      .select('role')
      .eq('id', callerUser.id)
      .maybeSingle();

    const callerRole = callerProfile?.role ?? (callerUser.user_metadata?.role as string | undefined);
    console.log('[ai-generate-schedule] caller_profile', {
      userId: callerUser.id,
      callerRole: callerRole || null,
    });
    if (callerRole !== 'superadmin' && callerRole !== 'admin') {
      console.warn('[ai-generate-schedule] forbidden_role', { callerRole: callerRole || null });
      return new Response(JSON.stringify({ error: 'Forbidden: admin/superadmin only' }), {
        status: 403,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const body = await req.json().catch(() => ({}));
    const month = String(body?.month || '');
    const overwrite = body?.overwrite !== false;

    const parsed = parseMonth(month);
    if (!parsed) {
      return new Response(JSON.stringify({ error: 'Invalid month format. Use YYYY-MM.' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const { monthStart, monthEnd } = parsed;
    const monthStartYmd = toYmdUtc(monthStart);
    const monthEndYmd = toYmdUtc(monthEnd);

    const runInsert = await adminClient
      .from('ai_schedule_runs')
      .insert({
        month_start: monthStartYmd,
        month_end: monthEndYmd,
        triggered_by: callerUser.id,
        status: 'failed',
        request_payload: { month, overwrite },
        summary: {},
      })
      .select('id')
      .single();

    if (runInsert.error || !runInsert.data) {
      throw new Error(runInsert.error?.message || 'Unable to create scheduling run');
    }

    runId = runInsert.data.id as string;

    const [classesRes, enrollmentsRes, availRes, blocksRes] = await Promise.all([
      adminClient
        .from('classes')
        .select('id, name, volunteer_id, time, end_time, day_of_week, status')
        .neq('status', 'archived'),
      adminClient
        .from('class_enrollments')
        .select('class_id, student_id, student:students!class_enrollments_student_id_fkey(volunteer_id)'),
      adminClient
        .from('volunteer_availability')
        .select('volunteer_id, weekday, start_time, end_time, active')
        .eq('active', true),
      adminClient
        .from('org_calendar_blocks')
        .select('start_at, end_at')
        .lte('start_at', `${monthEndYmd}T23:59:59Z`)
        .gte('end_at', `${monthStartYmd}T00:00:00Z`),
    ]);

    if (classesRes.error) throw new Error(classesRes.error.message || 'Failed to load classes');
    if (enrollmentsRes.error) throw new Error(enrollmentsRes.error.message || 'Failed to load enrollments');
    if (availRes.error) throw new Error(availRes.error.message || 'Failed to load volunteer availability');
    if (blocksRes.error) throw new Error(blocksRes.error.message || 'Failed to load org calendar blocks');

    const classes = ((classesRes.data || []) as ClassRow[])
      .filter((c) => c.status !== 'cancelled');
    const enrollments = (enrollmentsRes.data || []) as EnrollmentRow[];
    const availabilities = (availRes.data || []) as AvailabilityRow[];
    const orgBlocks = (blocksRes.data || []) as OrgBlockRow[];

    const issues: Issue[] = [];

    const studentIdsByClass = new Map<string, string[]>();
    const mismatchedClassIds = new Set<string>();

    for (const e of enrollments) {
      const list = studentIdsByClass.get(e.class_id) || [];
      list.push(e.student_id);
      studentIdsByClass.set(e.class_id, list);

      const studentTutor = e.student?.[0]?.volunteer_id || null;
      if (!studentTutor) continue;

      const cls = classes.find((c) => c.id === e.class_id);
      if (!cls?.volunteer_id) continue;
      if (studentTutor !== cls.volunteer_id) {
        mismatchedClassIds.add(e.class_id);
      }
    }

    const weeks = monthWeeks(monthStart, monthEnd);

    const availByVolunteer = new Map<string, AvailabilityRow[]>();
    for (const a of availabilities) {
      const list = availByVolunteer.get(a.volunteer_id) || [];
      list.push(a);
      availByVolunteer.set(a.volunteer_id, list);
    }

    const jobs: Job[] = [];

    for (const cls of classes) {
      if (!cls.volunteer_id) {
        for (const w of weeks) {
          issues.push({
            class_id: cls.id,
            week_start: w,
            reason: 'MISSING_VOLUNTEER',
            details: { class_name: cls.name },
          });
        }
        continue;
      }

      if (mismatchedClassIds.has(cls.id)) {
        for (const w of weeks) {
          issues.push({
            class_id: cls.id,
            week_start: w,
            reason: 'TUTOR_MISMATCH',
            details: { class_name: cls.name },
          });
        }
        continue;
      }

      const startMin = parseTimeToMin(cls.time);
      const endMin = parseTimeToMin(cls.end_time);
      const durationMin = startMin != null && endMin != null && endMin > startMin ? endMin - startMin : 60;
      const studentIds = studentIdsByClass.get(cls.id) || [];

      for (const w of weeks) {
        jobs.push({
          classId: cls.id,
          className: cls.name,
          volunteerId: cls.volunteer_id,
          weekStart: w,
          preferredDay: cls.day_of_week,
          preferredStartMin: startMin,
          durationMin,
          studentIds,
        });
      }
    }

    const byVolunteer = new Map<string, Interval[]>();
    const byStudent = new Map<string, Interval[]>();

    const planned: PlannedSession[] = [];
    const remaining = [...jobs];

    while (remaining.length > 0) {
      let bestJobIdx = -1;
      let bestJobCandidates: Candidate[] = [];

      for (let i = 0; i < remaining.length; i += 1) {
        const job = remaining[i];
        const allCandidates = buildCandidates(job, monthStart, monthEnd, availByVolunteer, orgBlocks);
        const feasible = allCandidates.filter((c) => {
          const vIntervals = byVolunteer.get(job.volunteerId) || [];
          if (vIntervals.some((it) => overlap(c.startTs, c.endTs, it.start, it.end))) return false;

          for (const sid of job.studentIds) {
            const sIntervals = byStudent.get(sid) || [];
            if (sIntervals.some((it) => overlap(c.startTs, c.endTs, it.start, it.end))) return false;
          }

          return true;
        });

        if (feasible.length === 0) continue;

        if (bestJobIdx === -1 || feasible.length < bestJobCandidates.length) {
          bestJobIdx = i;
          bestJobCandidates = feasible;
        }
      }

      if (bestJobIdx === -1) {
        for (const j of remaining) {
          issues.push({
            class_id: j.classId,
            week_start: j.weekStart,
            reason: 'NO_FEASIBLE_SLOT',
            details: {
              class_name: j.className,
              volunteer_id: j.volunteerId,
              duration_min: j.durationMin,
            },
          });
        }
        break;
      }

      const job = remaining.splice(bestJobIdx, 1)[0];
      const volunteerIntervals = byVolunteer.get(job.volunteerId) || [];

      let selected = bestJobCandidates[0];
      let selectedScore = Number.POSITIVE_INFINITY;

      for (const c of bestJobCandidates) {
        const gapPenalty = scheduleGapPenalty(volunteerIntervals, c.date, c.startTs, c.endTs);
        const dayPenalty = job.preferredDay == null ? 0 : Math.abs(job.preferredDay - c.dayOfWeek) * 40;
        const timePenalty = job.preferredStartMin == null ? 0 : Math.abs(job.preferredStartMin - c.startMin);
        const score = gapPenalty * 2 + dayPenalty + timePenalty;

        if (score < selectedScore) {
          selectedScore = score;
          selected = c;
        }
      }

      planned.push({ class_id: job.classId, date: selected.date, time: selected.time });

      const day = selected.date;
      const vList = byVolunteer.get(job.volunteerId) || [];
      vList.push({ start: selected.startTs, end: selected.endTs, day });
      byVolunteer.set(job.volunteerId, vList);

      for (const sid of job.studentIds) {
        const sList = byStudent.get(sid) || [];
        sList.push({ start: selected.startTs, end: selected.endTs, day });
        byStudent.set(sid, sList);
      }
    }

    let insertedCount = 0;
    if (overwrite) {
      const { data: replaceCount, error: replaceError } = await adminClient.rpc('replace_month_sessions', {
        _month_start: monthStartYmd,
        _month_end: monthEndYmd,
        _sessions: planned,
      });
      if (replaceError) throw new Error(replaceError.message || 'Failed to replace month sessions');
      insertedCount = Number(replaceCount || 0);
    }

    if (issues.length > 0 && runId) {
      const issueRows = issues.map((i) => ({
        run_id: runId,
        class_id: i.class_id,
        week_start: i.week_start,
        reason: i.reason,
        details: i.details,
      }));
      const { error: issueError } = await adminClient.from('ai_schedule_run_issues').insert(issueRows);
      if (issueError) {
        throw new Error(issueError.message || 'Failed to save scheduling issues');
      }
    }

    const status = issues.length > 0 ? 'partial' : 'success';

    if (runId) {
      const { error: runUpdateError } = await adminClient
        .from('ai_schedule_runs')
        .update({
          status,
          scheduled_count: insertedCount,
          unscheduled_count: issues.length,
          summary: {
            planned_count: planned.length,
            inserted_count: insertedCount,
            weeks: weeks.length,
          },
        })
        .eq('id', runId);

      if (runUpdateError) {
        throw new Error(runUpdateError.message || 'Failed to finalize run');
      }
    }

    return new Response(JSON.stringify({
      run_id: runId,
      month_start: monthStartYmd,
      month_end: monthEndYmd,
      scheduled_count: insertedCount,
      unscheduled_count: issues.length,
      issues: issues.slice(0, 10),
    }), {
      status: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';

    if (runId) {
      await adminClient
        .from('ai_schedule_runs')
        .update({
          status: 'failed',
          summary: { error: message },
        })
        .eq('id', runId);
    }

    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
