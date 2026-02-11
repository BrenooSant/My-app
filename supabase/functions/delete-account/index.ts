import { serve } from "https://deno.land/std/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js";

serve(async (req) => {
  console.log("[FN] request received");

  const authHeader = req.headers.get("Authorization");
  console.log("[FN] auth header exists:", !!authHeader);

  if (!authHeader) {
    return new Response("Missing Authorization header", { status: 401 });
  }

  const supabase = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
  );

  const token = authHeader.replace("Bearer ", "");

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser(token);

  console.log("[FN] getUser:", { userId: user?.id, error });

  if (error || !user) {
    return new Response("Invalid user", { status: 401 });
  }

  const { error: deleteError } =
    await supabase.auth.admin.deleteUser(user.id);

  console.log("[FN] deleteUser:", deleteError);

  if (deleteError) {
    return new Response(deleteError.message, { status: 400 });
  }

  return new Response(JSON.stringify({ success: true }), {
    headers: { "Content-Type": "application/json" },
  });
});