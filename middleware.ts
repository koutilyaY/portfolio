import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// The /admin page renders its own login UI when unauthenticated and performs the
// authoritative HMAC session check server-side (app/admin/page.tsx).
// This middleware only hardens caching/indexing for admin routes at the edge.
export function middleware(req: NextRequest) {
  const res = NextResponse.next();

  if (req.nextUrl.pathname.startsWith("/admin")) {
    res.headers.set("Cache-Control", "no-store, max-age=0");
    res.headers.set("X-Robots-Tag", "noindex, nofollow");
  }

  return res;
}

export const config = {
  matcher: ["/admin/:path*"],
};
