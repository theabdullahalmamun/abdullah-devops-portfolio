import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { getDb } from "@/db";
import { portfolioContent } from "@/db/schema";
import { defaultContent, SiteContent } from "@/lib/content";
import { isAdminRequest } from "@/lib/server-auth";

export async function GET() {
  const rows = await getDb().select().from(portfolioContent).where(eq(portfolioContent.id, "main")).limit(1);
  if (!rows[0]) return NextResponse.json(defaultContent);
  try {
    const saved = JSON.parse(rows[0].payload) as SiteContent;
    if (!saved.socials?.linkedin || saved.socials.linkedin === "https://www.linkedin.com/") {
      saved.socials = { ...saved.socials, linkedin: defaultContent.socials.linkedin };
    }
    return NextResponse.json(saved);
  }
  catch { return NextResponse.json(defaultContent); }
}

export async function PUT(request: NextRequest) {
  if (!isAdminRequest(request)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const content = await request.json() as SiteContent;
  if (!content?.profile?.name || !Array.isArray(content.skills) || !Array.isArray(content.projects)) return NextResponse.json({ error: "Invalid content" }, { status: 400 });
  const updatedAt = new Date().toISOString();
  await getDb().insert(portfolioContent).values({ id: "main", payload: JSON.stringify(content), updatedAt }).onConflictDoUpdate({ target: portfolioContent.id, set: { payload: JSON.stringify(content), updatedAt } });
  return NextResponse.json({ ok: true, updatedAt });
}
