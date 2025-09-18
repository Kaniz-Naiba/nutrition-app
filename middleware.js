import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET || "supersecret";

// Protect specific routes
const protectedRoutes = ["/tracker", "/favorites", "/nutritionist", "/research", "/admin"];

export async function middleware(req) {
  const { pathname } = req.nextUrl;

  if (protectedRoutes.some((route) => pathname.startsWith(route))) {
    const token = req.cookies.get("token")?.value;

    if (!token) {
      return NextResponse.redirect(new URL("/auth/login", req.url));
    }

    try {
      jwt.verify(token, SECRET);
    } catch (err) {
      return NextResponse.redirect(new URL("/auth/login", req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/tracker/:path*", "/favorites/:path*", "/nutritionist/:path*", "/research/:path*", "/admin/:path*"],
};
