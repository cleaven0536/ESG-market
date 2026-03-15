const USER_KEY = "esg-user";

export interface User {
  id: string;
  name: string;
}

function getCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(new RegExp("(?:^|; )" + name.replace(/[^.*+?^${}()|[\]\\]/g, "\\$&") + "=([^;]*)"));
  return match ? decodeURIComponent(match[1]) : null;
}

/** Prefer SSO cookie (platform user), then localStorage (local mock login). Same user system. */
export function getUser(): User | null {
  if (typeof window === "undefined") return null;
  try {
    const fromCookie = getCookie(USER_KEY);
    if (fromCookie) {
      const parsed = JSON.parse(fromCookie) as User;
      if (parsed?.id != null && parsed?.name != null) return parsed;
    }
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function setUser(user: User): void {
  const value = JSON.stringify(user);
  localStorage.setItem(USER_KEY, value);
  if (typeof document !== "undefined") {
    document.cookie = `${USER_KEY}=${encodeURIComponent(value)};path=/;max-age=${7 * 24 * 60 * 60};samesite=lax`;
  }
}

export function logout(): void {
  localStorage.removeItem(USER_KEY);
  if (typeof document !== "undefined") {
    document.cookie = `${USER_KEY}=;path=/;max-age=0`;
  }
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars -- mock login ignores password
export function mockLogin(username: string, _password?: string): User {
  return { id: "1", name: username || "用户" };
}
