import { env } from "cloudflare:workers";
import { NextRequest, NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/server-auth";

const CV_KEY = "portfolio/latest-cv.pdf";

export async function GET() {
  const file = await env.BUCKET.get(CV_KEY);
  if (!file) return new NextResponse("CV has not been uploaded yet.", { status: 404 });
  return new Response(file.body, { headers: { "content-type": "application/pdf", "content-disposition": "attachment; filename=Abdullah-Al-Mamun-CV.pdf", "cache-control": "public, max-age=3600" } });
}

export async function PUT(request: NextRequest) {
  if (!isAdminRequest(request)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const form = await request.formData();
  const file = form.get("cv");
  if (!(file instanceof File) || file.type !== "application/pdf" || file.size > 8 * 1024 * 1024) return NextResponse.json({ error: "Choose a PDF smaller than 8 MB." }, { status: 400 });
  await env.BUCKET.put(CV_KEY, await file.arrayBuffer(), { httpMetadata: { contentType: "application/pdf" }, customMetadata: { originalName: file.name, uploadedAt: new Date().toISOString() } });
  return NextResponse.json({ ok: true, filename: file.name });
}
