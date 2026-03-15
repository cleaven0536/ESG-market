import { NextRequest, NextResponse } from "next/server";

const COOKIE_NAME = "esg-user";

export interface User {
  id: string;
  name: string;
}

/**
 * GET /api/me - return current user from cookie (SSO or same user system).
 */
export async function GET(request: NextRequest) {
  const cookie = request.cookies.get(COOKIE_NAME);
  if (!cookie?.value) {
    return NextResponse.json({ user: null }, { status: 200 });
  }
  try {
    const user = JSON.parse(cookie.value) as User;
    if (typeof user.id !== "string" || typeof user.name !== "string") {
      return NextResponse.json({ user: null }, { status: 200 });
    }
    return NextResponse.json({ user });
  } catch {
    return NextResponse.json({ user: null }, { status: 200 });
  }
}
