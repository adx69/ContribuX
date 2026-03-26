import { NextResponse } from "next/server";

export function proxy(request) {
  const token = request.cookies.get("better-auth.session_token")?.value
    || request.cookies.get("__Secure-better-auth.session_token")?.value;
  return token ? NextResponse.next() : NextResponse.redirect(new URL("/auth/login", request.url));
}

export const config = {
  matcher: ["/dashboard/:path*", "/bookings/:path*", "/wallet/:path*", "/profile/:path*", "/listings/create/:path*"],
};
