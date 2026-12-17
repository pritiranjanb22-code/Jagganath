import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PUBLIC_ROUTES = [
  "/",
  "/portfolio",
  "/services",
  "/shop",
  "/blog",
  "/about",
  "/contact",
  "/faq",
  "/login",
  "/register",
  "/forgot-password",
  "/reset-password",
  "/verify-email",
  "/book",
  "/api/auth",
  "/api/webhooks",
  "/api/uploadthing",
];

const CLIENT_ROUTES = ["/client"];
const PHOTOGRAPHER_ROUTES = ["/photographer"];
const ADMIN_ROUTES = ["/admin"];

export default auth((req) => {
  const { nextUrl, auth: session } = req;
  const isLoggedIn = !!session?.user;
  const userRole = session?.user?.role || "CLIENT";

  // Allow public routes
  const isPublicRoute = PUBLIC_ROUTES.some((route) =>
    nextUrl.pathname.startsWith(route)
  );
  
  // Allow static files and API routes
  const isStaticFile = nextUrl.pathname.startsWith("/_next") ||
    nextUrl.pathname.startsWith("/static") ||
    nextUrl.pathname.startsWith("/favicon") ||
    nextUrl.pathname.startsWith("/robots") ||
    nextUrl.pathname.startsWith("/sitemap") ||
    nextUrl.pathname.startsWith("/api/uploadthing");

  if (isPublicRoute || isStaticFile) {
    return NextResponse.next();
  }

  // Redirect to login if not authenticated
  if (!isLoggedIn) {
    const callbackUrl = encodeURIComponent(nextUrl.pathname + nextUrl.search);
    return NextResponse.redirect(
      new URL(`/login?callbackUrl=${callbackUrl}`, nextUrl.origin)
    );
  }

  // Role-based route protection
  const isClientRoute = CLIENT_ROUTES.some((route) =>
    nextUrl.pathname.startsWith(route)
  );
  const isPhotographerRoute = PHOTOGRAPHER_ROUTES.some((route) =>
    nextUrl.pathname.startsWith(route)
  );
  const isAdminRoute = ADMIN_ROUTES.some((route) =>
    nextUrl.pathname.startsWith(route)
  );

  // Admin routes - only ADMIN
  if (isAdminRoute && userRole !== "ADMIN") {
    return NextResponse.redirect(new URL("/client", nextUrl.origin));
  }

  // Photographer routes - PHOTOGRAPHER or ADMIN
  if (isPhotographerRoute && !["PHOTOGRAPHER", "ADMIN"].includes(userRole)) {
    return NextResponse.redirect(new URL("/client", nextUrl.origin));
  }

  // Client routes - all authenticated users
  if (isClientRoute) {
    return NextResponse.next();
  }

  // Default: allow for authenticated users
  return NextResponse.next();
});

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api/auth (NextAuth routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    "/((?!api/auth|_next/static|_next/image|favicon.ico|.*\\.png$).*)",
  ],
};