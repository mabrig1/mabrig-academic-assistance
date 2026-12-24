import { NextRequest, NextResponse } from "next/server";

const ADMIN_USER = "admin";
const MIN_PASSWORD_LENGTH = 16;

async function sha256(value: string) {
  return new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value)));
}

// Compares digests in full so the response time does not reveal how much of
// the password was right.
async function matches(given: string, expected: string) {
  const [a, b] = await Promise.all([sha256(given), sha256(expected)]);
  let difference = 0;
  for (let i = 0; i < a.length; i += 1) difference |= a[i] ^ b[i];
  return difference === 0;
}

function unauthorized() {
  return new NextResponse("Admin authentication required.", {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic realm="Mabrig Print Shop Admin", charset="UTF-8"',
      "Cache-Control": "no-store",
    },
  });
}

export async function middleware(request: NextRequest) {
  // Set in the hosting provider, never in the code. This repository is public.
  const adminPassword = process.env.ADMIN_PASSWORD || "";
  if (adminPassword.length < MIN_PASSWORD_LENGTH) {
    console.error(`Admin is locked: ADMIN_PASSWORD must be set to at least ${MIN_PASSWORD_LENGTH} characters.`);
    return new NextResponse("Admin sign-in is not set up. Set ADMIN_PASSWORD on the server and redeploy.", {
      status: 503,
      headers: { "Cache-Control": "no-store" },
    });
  }

  const authorization = request.headers.get("authorization");
  if (!authorization?.startsWith("Basic ")) return unauthorized();

  try {
    const bytes = Uint8Array.from(atob(authorization.slice(6)), character => character.charCodeAt(0));
    const decoded = new TextDecoder().decode(bytes);
    const separator = decoded.indexOf(":");
    if (separator < 0) return unauthorized();

    const validUser = decoded.slice(0, separator) === ADMIN_USER;
    const validPassword = await matches(decoded.slice(separator + 1), adminPassword);
    return validUser && validPassword ? NextResponse.next() : unauthorized();
  } catch {
    return unauthorized();
  }
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
