import { NextResponse } from "next/server";
import { syncCursor } from "@/lib/memory";

export const dynamic = "force-dynamic";

// Cheap polling endpoint for 速记同步: returns a cursor derived from file
// mtimes/sizes. When it changes, the dashboard refreshes.
export async function GET() {
  return NextResponse.json(
    { cursor: syncCursor(), at: new Date().toISOString() },
    { headers: { "Cache-Control": "no-store" } },
  );
}
