import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const APP_PREFIX = "/app";
const AUTH_PATHS = ["/login", "/register"];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasToken = Boolean(request.cookies.get("user_token")?.value);

  if (pathname.startsWith(APP_PREFIX) && !hasToken) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }

  if (AUTH_PATHS.some((path) => pathname.startsWith(path)) && hasToken) {
    const url = request.nextUrl.clone();
    url.pathname = "/app/projects";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/app/:path*", "/login", "/register"]
};
