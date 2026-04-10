// middleware.ts
import { NextRequest, NextResponse } from "next/server";

// Define public routes that don't require authentication
const PUBLIC_ROUTES = [
  "/",
  "/login",
  "/signup",
  "/privacy-policy",
  "/terms",
  "/reset-password",
  "/categories",
  "/search",
];

// Define auth-only routes (login/signup pages)
const AUTH_ROUTES = ["/login", "/signup"];

const DEFAULT_REDIRECT = "/"; // where to redirect logged-in users if on auth pages
const LOGIN_PAGE = "/login"; // where to redirect if not logged in

/**
 * Check if the route is public
 */
function isPublicRoute(pathname: string): boolean {
  return PUBLIC_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(route + "/")
  );
}

/**
 * Check if the route is an auth route (login/signup)
 */
function isAuthRoute(pathname: string): boolean {
  return AUTH_ROUTES.includes(pathname);
}

export async function middleware(request: NextRequest) {
  const { nextUrl } = request;
  const pathname = nextUrl.pathname;

  // Get the token from cookies
  const token = request.cookies.get("dealdome_access_token")?.value;

  // Verify if user is authenticated
  const isAuthenticated = token ?? false;

  // Check route types
  const isPublic = isPublicRoute(pathname);
  const isAuth = isAuthRoute(pathname);
  // If user is authenticated and trying to access auth pages (login/signup),
  // redirect to home
  if (isAuthenticated && isAuth) {
    return NextResponse.redirect(new URL(DEFAULT_REDIRECT, nextUrl));
  }

  // If user is not authenticated and trying to access protected routes,
  // redirect to login with return URL
  if (!isAuthenticated && !isPublic) {
    const loginUrl = new URL(LOGIN_PAGE, nextUrl);
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // If token exists but is invalid, clear the cookie and redirect to login
  // (only for protected routes)
  if (token && !isAuthenticated && !isPublic) {
    const response = NextResponse.redirect(new URL(LOGIN_PAGE, nextUrl));
    response.cookies.delete("dealdome_access_token");
    return response;
  }

  // Allow the request to continue
  return NextResponse.next();
}

// Configure which routes the middleware should run on
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder files
     * - fonts folder files
     */
    "/((?!api|_next/static|_next/image|favicon.ico|public|fonts).*)",
  ],
};
