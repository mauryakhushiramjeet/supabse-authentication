import { NextRequest, NextResponse } from "next/server";
import { updateSession } from "@/app/utils/supabase/middleware";

export async function middleware(request: NextRequest) {
  // update user's auth session
  // return await updateSession(request);

  const path = request.nextUrl.pathname;
  const isPublic = path == "/register" || path == "/login";
  console.log("path is in response herader  save", path);
  const token = request.cookies.get("supatoken")?.value;
  console.log(token);
 
  if (token && isPublic) {
    return NextResponse.redirect(new URL("/", request.nextUrl));
  }
  if (!token && !isPublic) {
    return NextResponse.redirect(new URL("/login", request.nextUrl));
  }
  return NextResponse.next();
}
export const config = {
  matcher: [
    "/",
    "/login",
    "/register",
    "/auth/reset-password",
    "/auth/forgot-password",
    "/auth/confirm",
  ],
};
