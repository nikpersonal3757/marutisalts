import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const hostHeader =
    request.headers.get("x-forwarded-host") ??
    request.headers.get("host") ??
    "";
  const hostname = hostHeader.split(":")[0].toLowerCase();
  const proto = request.headers.get("x-forwarded-proto")?.toLowerCase();

  const isApex = hostname === "marutisalts.com";
  const isProductionHost = isApex || hostname === "www.marutisalts.com";
  const isHttp = isProductionHost && proto === "http";

  if (isApex || isHttp) {
    const destination = new URL(
      `${request.nextUrl.pathname}${request.nextUrl.search}`,
      "https://www.marutisalts.com"
    );
    return NextResponse.redirect(destination, 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|webp|svg|ico|mp4|pdf|woff2?)$).*)",
  ],
};
