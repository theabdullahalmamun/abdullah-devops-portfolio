import { NextRequest, NextResponse } from "next/server";
import { desc } from "drizzle-orm";
import { getDb } from "@/db";
import { contactMessages } from "@/db/schema";
import { isAdminRequest } from "@/lib/server-auth";

export async function GET(request: NextRequest) {
  if (!isAdminRequest(request)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const messages = await getDb().select().from(contactMessages).orderBy(desc(contactMessages.createdAt)).limit(100);
  return NextResponse.json(messages);
}
