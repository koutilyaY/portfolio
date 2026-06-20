import "server-only";
import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

export const SESSION_COOKIE = "ky_admin";

// A constant payload we sign; possessing a valid HMAC of it == authenticated.
const SESSION_PAYLOAD = "admin:authenticated";

function sessionSecret(): string {
  // Fall back to a dev-only secret so local builds work without env vars.
  return process.env.ADMIN_SESSION_SECRET || "dev-insecure-session-secret-change-me";
}

/** Deterministic signed session token. */
export function signSession(): string {
  return createHmac("sha256", sessionSecret()).update(SESSION_PAYLOAD).digest("hex");
}

function safeEqual(a: string, b: string): boolean {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  if (ab.length !== bb.length) return false;
  return timingSafeEqual(ab, bb);
}

/** Validate a session token from the cookie. */
export function verifySession(token: string | undefined | null): boolean {
  if (!token) return false;
  return safeEqual(token, signSession());
}

/** Check the submitted password against ADMIN_PASSWORD (constant-time). */
export function checkPassword(input: string): boolean {
  const expected = process.env.ADMIN_PASSWORD || "";
  if (!expected) return false;
  return safeEqual(input, expected);
}

/** Read the session cookie and report whether the request is authenticated. */
export async function isAuthenticated(): Promise<boolean> {
  const store = await cookies();
  return verifySession(store.get(SESSION_COOKIE)?.value);
}
