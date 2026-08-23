import { NextRequest } from "next/server";

export const ADMIN_EMAIL = "imtiazalmamun@gmail.com";

export function isAdminRequest(request: NextRequest) {
  return request.headers.get("oai-authenticated-user-email")?.toLowerCase() === ADMIN_EMAIL;
}
