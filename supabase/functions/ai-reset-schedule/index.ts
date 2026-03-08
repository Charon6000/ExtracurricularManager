import { createClient } from 'npm:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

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

  if (!accessToken) {
    return new Response(JSON.stringify({ error: 'Missing or invalid auth token' }), {
      status: 401,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }

  try {
    const {
      data: { user: callerUser },
      error: callerError,
    } = await adminClient.auth.getUser(accessToken);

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
    if (callerRole !== 'superadmin' && callerRole !== 'admin') {
      return new Response(JSON.stringify({ error: 'Forbidden: admin/superadmin only' }), {
        status: 403,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const body = await req.json().catch(() => ({}));
    const month = String(body?.month || '');
    const clearRuns = body?.clear_runs !== false;

    const parsed = parseMonth(month);
    if (!parsed) {
      return new Response(JSON.stringify({ error: 'Invalid month format. Use YYYY-MM.' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const monthStartYmd = toYmdUtc(parsed.monthStart);
    const monthEndYmd = toYmdUtc(parsed.monthEnd);

    const { data, error } = await adminClient.rpc('reset_month_schedule', {
      _month_start: monthStartYmd,
      _month_end: monthEndYmd,
      _clear_runs: clearRuns,
    });

    if (error) {
      throw new Error(error.message || 'Failed to reset month schedule');
    }

    return new Response(JSON.stringify({
      ok: true,
      month_start: monthStartYmd,
      month_end: monthEndYmd,
      ...(typeof data === 'object' && data ? data : {}),
    }), {
      status: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
