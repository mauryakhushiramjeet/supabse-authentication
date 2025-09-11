import { type NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";

export async function updateSession(request: NextRequest) {
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
        },
      },
    }
  );

  // refresh session
  // await supabase.auth.getUser();

  // // get the current user
  // const {
  //   data: { user },
  // } = await supabase.auth.getUser();

  // // if user does not exist → redirect to login
  // console.log(user);
  // // if (!user) {
  // //   return NextResponse.redirect(new URL("/login", request.url));
  // // }
  // const path = new URL(request.url).pathname;
  // // user exists → allow access
  // const isPublic = path == "/register" || path == "/login";
  // const token = request.cookies.get("supatoken")?.value;
  // console.log("token is here", token);
  // if (token && isPublic) {
  //   return NextResponse.redirect(new URL("/", request.url));
  // }
  // if (!token && !isPublic) {
  //   return NextResponse.redirect(new URL("/login", request.url));
  // }
  // return NextResponse.next();
  const path = request.nextUrl.pathname;
  const isPublic =
    path == "/register" ||
    path == "/login" ||
    path.startsWith("/auth/confirm") ||
    path.startsWith("/auth/forgot-password") ||
    path.startsWith("/auth/reset-password");
  const token = request.cookies.get("supatoken")?.value;
  // console.log("see this token", token, isPublic);
  if (token && isPublic) {
    return NextResponse.redirect(new URL("/", request.nextUrl));
  }
  if (!token && !isPublic) {
    return NextResponse.redirect(new URL("/login", request.nextUrl));
  }
  return NextResponse.next();
}
