import { NextResponse } from "next/server";

export default function noIndexnoFollow() {
  const res = NextResponse.next();
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  return res;
}

export const config = {
  matcher: [
    "/merci",
    "/merci/:path*",
    "/legal",
    "/legal/:path*",
    "/backup",
    "/backup/:path*",
  ],
};
