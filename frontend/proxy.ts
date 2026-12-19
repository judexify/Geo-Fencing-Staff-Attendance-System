import { JWTPayload, jwtVerify } from "jose";
import { NextRequest, NextResponse } from "next/server";

// Helper: is this token genuine? Returns what's inside it if yes, or null if no
async function verifyToken(
  token: string | undefined,
  secret: Uint8Array<ArrayBuffer>,
): Promise<JWTPayload | null> {
  if (!token) return null;

  // jwtVerify throws when a token is fake, edited or expired, so catch that here
  try {
    const { payload } = await jwtVerify(token, secret, {
      algorithms: ["HS256"],
    });

    return payload;
  } catch {
    return null;
  }
}

// The guard: runs before a page loads and decides whether the visitor may go in
export async function proxy(request: NextRequest) {
  // Read the "session" cookie the login action.ts set
  const token = request.cookies.get("session");

  // The sections of the app that need a signed-in user
  const pathRoles = ["/employee", "/manager", "/admin"];

  // Is the visitor trying to open one of those protected sections?
  const foundPath = pathRoles.some((p) =>
    request.nextUrl.pathname.startsWith(p),
  );

  // No cookie and a protected page: send them to sign in
  if (!token && foundPath) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // No cookie and a public page (like /login): let them in
  if (!token) {
    return NextResponse.next();
  }

  const jwtSecret = process.env.JWT_SECRET;

  if (!jwtSecret) throw new Error("JWT_SECRET is not set in .env.local");

  const secret = new TextEncoder().encode(jwtSecret);

  const tokensValue = token.value;

  // Ask the helper whether the token is genuine
  const session = await verifyToken(tokensValue, secret);

  // Not genuine (fake, edited or expired): send them to sign in again
  if (!session) {
    const response = NextResponse.redirect(new URL("/login", request.url));
    response.cookies.delete("session"); // important if a token fails, so clears stale cookies
    return response;
  }

  const roles = ["Employee", "Manager", "Admin"];
  const role = roles.find((r) => session.role === r);
  if (!role) return NextResponse.redirect(new URL("/login", request.url));

  const orgRole = role.toLowerCase();

  const roleHome = `/${orgRole}/dashboard`;
  // The section of the app their role is allowed in, e.g. "/manager"
  const roleSection = `/${orgRole}`;

  const pathname = request.nextUrl.pathname;

  // Are they inside their own section? ("/manager" itself, or anything under "/manager/")
  const path =
    pathname === roleSection || pathname.startsWith(`${roleSection}/`);

  // Wrong section, or on /login while signed in: send them to their own dashboard
  if (!path) {
    return NextResponse.redirect(new URL(roleHome, request.url));
  }

  // Genuine token: let them in
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/login", // so signed-in users can be sent to their dashboard
    "/manager/:path*", // /manager and everything under it
    "/employee/:path*",
    "/admin/:path*",
  ],
};
