import { serve } from "https://deno.land/std/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js";

serve(async (req) => {
  if (req.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

  const authHeader = req.headers.get("Authorization");
  if (!authHeader) {
    return new Response("Missing Authorization header", { status: 401 });
  }

  const token = authHeader.replace("Bearer ", "");

  // ✅ 1. Client APENAS para validar o usuário (ANON KEY)
  const supabaseUserClient = createClient(
    
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_ANON_KEY")!,
  );
    console.log("ENV CHECK", {
      hasAnon: !!Deno.env.get("SUPABASE_ANON_KEY"),
      hasService: !!Deno.env.get("SUPABASE_SERVICE_ROLE_KEY"),
    });
  const {
    data: { user },
    error: userError,
  } = await supabaseUserClient.auth.getUser(token);

  if (userError || !user) {
    return new Response("Invalid user token", { status: 401 });
  }

  // ✅ 2. Client ADMIN para deletar usuário
  const supabaseAdmin = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
  );

  const { error: profileDeleteError } = await supabaseAdmin
    .from("profiles")
    .delete()
    .eq("id", user.id);

  if (profileDeleteError) {
    return new Response(profileDeleteError.message, { status: 400 });
  }

  const { error: deleteError } = await supabaseAdmin.auth.admin.deleteUser(user.id);

  if (deleteError) {
    return new Response(deleteError.message, { status: 400 });
  }

  return new Response(JSON.stringify({ success: true }), {
    headers: { "Content-Type": "application/json" },
  });
});