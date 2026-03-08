import { createClient } from 'npm:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

function generatePassword(length = 12) {
  const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%';
  const bytes = crypto.getRandomValues(new Uint8Array(length));
  return Array.from(bytes, (byte) => chars[byte % chars.length]).join('');
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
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
    if (callerRole !== 'superadmin') {
      return new Response(JSON.stringify({ error: 'Forbidden: superadmin only' }), {
        status: 403,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const { firstName, lastName, email, phone, role } = await req.json();
    const normalizedEmail = String(email || '').trim().toLowerCase();
    const fallbackName = normalizedEmail.split('@')[0] || 'user';
    const normalizedFirstName = String(firstName || fallbackName).trim();
    const normalizedLastName = String(lastName || '').trim();
    const normalizedRole = String(role || '').trim();
    const normalizedPhone = phone ? String(phone).trim() : null;

    if (!normalizedEmail) {
      return new Response(JSON.stringify({ error: 'Email is required' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (normalizedRole !== 'parent' && normalizedRole !== 'volunteer') {
      return new Response(JSON.stringify({ error: 'Invalid role' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const password = generatePassword();
    const { data: createdUser, error: createUserError } = await adminClient.auth.admin.createUser({
      email: normalizedEmail,
      password,
      email_confirm: true,
      user_metadata: {
        role: normalizedRole,
        first_name: normalizedFirstName,
        last_name: normalizedLastName,
        phone: normalizedPhone,
      },
    });

    if (createUserError || !createdUser.user) {
      return new Response(JSON.stringify({ error: createUserError?.message || 'Create user failed' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const { error: profileError } = await adminClient.from('profiles').upsert(
      {
        id: createdUser.user.id,
        first_name: normalizedFirstName,
        last_name: normalizedLastName,
        email: normalizedEmail,
        role: normalizedRole,
        phone: normalizedPhone,
        status: 'active',
      },
      { onConflict: 'id' },
    );

    if (profileError) {
      await adminClient.auth.admin.deleteUser(createdUser.user.id);
      return new Response(JSON.stringify({ error: `Profile create failed: ${profileError.message}` }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    return new Response(
      JSON.stringify({
        user_id: createdUser.user.id,
        email: normalizedEmail,
        password,
      }),
      {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      },
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
