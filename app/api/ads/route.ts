import { NextResponse } from "next/server";
import { getAccess } from "@/lib/billing/access";
import { getPrisma } from "@/lib/prisma";

// Whether this visitor should see ads: everyone except logged-in Pro
// subscribers. Pages are static, so components/AdsLoader.tsx and
// components/AdUnit.tsx ask here from the browser (lib/ads-client.ts).
// Visitors without a session never reach the database: getAccess returns
// before any query, and the Neon pool only connects on a query.
export const dynamic = "force-dynamic";

export async function GET() {
  const access = await getAccess(getPrisma());
  return NextResponse.json({ ads: !access.pro }, { headers: { "Cache-Control": "private, no-store" } });
}
