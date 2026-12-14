import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const pathname = req.nextUrl.pathname;
    if (pathname.startsWith("/admin") && req.nextauth.token?.role !== "ADMIN") {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }
    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token,
    },
    pages: {
      signIn: "/login",
    },
  }
);

export const config = {
  matcher: [
    "/dashboard",
    "/dashboard/:path*",
    "/pos",
    "/pos/:path*",
    "/inventory",
    "/inventory/:path*",
    "/invoices",
    "/invoices/:path*",
    "/analytics",
    "/analytics/:path*",
    "/shops",
    "/shops/:path*",
    "/staff",
    "/staff/:path*",
    "/settings",
    "/settings/:path*",
    "/subscription",
    "/subscription/:path*",
    "/admin",
    "/admin/:path*",
  ],
};
