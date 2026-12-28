import { getSessionCookie } from "better-auth/cookies";
import { NextResponse, type NextRequest } from "next/server";

const PUBLIC = ["/sign-in", "/not-invited"];

/** Fast first gate: no session cookie → sign-in page. Real checks happen on the server (ADR-0013). */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isPublic = PUBLIC.some((p) => pathname === p || pathname.startsWith(`${p}/`));
  const hasSession = Boolean(getSessionCookie(request));

  if (!hasSession && !isPublic) {
    const url = new URL("/sign-in", request.url);
    if (pathname !== "/") url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }
  if (hasSession && pathname === "/sign-in")
    return NextResponse.redirect(new URL("/", request.url));
  return NextResponse.next();
}

export const config = {
  // Skip Next internals, the auth API, static files and uploads.
  matcher: [
    "/((?!api/auth|_next/static|_next/image|uploads|favicon.ico|.*\\.(?:svg|png|jpg|webp)$).*)",
  ],
};
