// app/api/[id]/route.ts
import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabase";
import { PORTFOLIO_TABLES, type PortfolioTable } from "@/lib/fetchdata";
import { PostgrestError } from "@supabase/supabase-js";

type Params = Promise<{ id: string }>;

export async function GET(
  request: Request,
  context: { params: Params }
) {
  const auth = request.headers.get("authorization");
  if (auth !== process.env.API_AUTH_KEY) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  if (!PORTFOLIO_TABLES.includes(id as PortfolioTable)) {
    return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
  }

  const { data, error }: { data: unknown[] | null; error: PostgrestError | null } =
    await supabaseServer.from(id).select("*");

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data, {
    status: 200,
    headers: {
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=60",
      "X-Content-Type-Options": "nosniff",
      "X-Frame-Options": "DENY",
    },
  });
}
