import { NextRequest, NextResponse } from "next/server";

const PLATFORM_URL = process.env.ESG_PLATFORM_URL ?? "http://localhost:8080";
const COOKIE_NAME = "esg-user";
const COOKIE_MAX_AGE = 7 * 24 * 60 * 60; // 7 days

export async function GET(request: NextRequest) {
  const token = request.nextUrl.searchParams.get("token");
  const locale = request.nextUrl.searchParams.get("locale") ?? "zh";

  if (!token) {
    return NextResponse.redirect(new URL(`/${locale}`, request.url));
  }

  try {
    const res = await fetch(
      `${PLATFORM_URL}/api/sso/verify?token=${encodeURIComponent(token)}`,
      { cache: "no-store" }
    );

    if (!res.ok) {
      return NextResponse.redirect(new URL(`/${locale}`, request.url));
    }

    const data = (await res.json()) as { userId: string; username: string };
    const user = { id: data.userId, name: data.username };

    const redirectUrl = new URL(`/${locale}`, request.url);
    const response = NextResponse.redirect(redirectUrl);
    response.cookies.set(COOKIE_NAME, JSON.stringify(user), {
      path: "/",
      maxAge: COOKIE_MAX_AGE,
      sameSite: "lax",
      httpOnly: false, // so client getuser() can read from cookie
    });
    return response;
  } catch {
    return NextResponse.redirect(new URL(`/${locale}`, request.url));
  }
}
