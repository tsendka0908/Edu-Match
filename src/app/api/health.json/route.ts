export const dynamic = "force-static";

export function GET() {
  const supabaseConfigured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );

  return Response.json({
    status: "ok",
    service: "edumatch",
    supabase: supabaseConfigured ? "configured" : "not_configured",
  });
}
