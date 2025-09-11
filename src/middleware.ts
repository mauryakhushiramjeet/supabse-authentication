import { NextRequest, NextResponse } from "next/server";
import { updateSession } from "@/app/utils/supabase/middleware";

export async function middleware(request: NextRequest) {

  
  return await updateSession(request);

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
