import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (pathname.startsWith("/admin")) {
    // allow login and assets
    if (
      pathname === "/admin/login" ||
      pathname.startsWith("/admin/static") ||
      pathname.startsWith("/api")
    ) {
      return NextResponse.next();
    }

    const cookie = req.cookies.get("admin_token")?.value;
    const secret = process.env.ADMIN_SECRET;
    if (!cookie || !secret || cookie !== secret) {
      const url = req.nextUrl.clone();
      url.pathname = "/admin/login";
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
