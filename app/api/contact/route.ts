import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/db";
import { contactMessages } from "@/db/schema";

export async function POST(request: NextRequest) {
  const body = await request.json() as { name?: string; email?: string; message?: string };
  const name = body.name?.trim().slice(0, 100), email = body.email?.trim().slice(0, 180), message = body.message?.trim().slice(0, 3000);
  if (!name || !email || !message || !email.includes("@")) return NextResponse.json({ error: "Please complete every field." }, { status: 400 });
  await getDb().insert(contactMessages).values({ name, email, message, createdAt: new Date().toISOString(), read: false });
  return NextResponse.json({ ok: true });
}
