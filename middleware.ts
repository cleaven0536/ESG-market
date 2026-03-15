import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const locales = ["zh", "en"] as const;
const defaultLocale = "zh";

function getLocale(request: NextRequest): string {
  const pathname = request.nextUrl.pathname;
  const segment = pathname.split("/")[1];
  if (locales.includes(segment as "zh" | "en")) return segment;
  return defaultLocale;
}

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  if (pathname.startsWith("/_next") || pathname.startsWith("/api") || pathname.includes(".")) {
    return NextResponse.next();
  }
  const locale = getLocale(request);
  if (pathname === "/") {
    return NextResponse.redirect(new URL(`/${defaultLocale}`, request.url));
  }
  if (!locales.includes(pathname.slice(1).split("/")[0] as "zh" | "en")) {
    return NextResponse.redirect(new URL(`/${defaultLocale}${pathname}`, request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
