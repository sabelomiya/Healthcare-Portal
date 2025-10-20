import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const protectedRoutes = ['/dashboard', '/assistant', '/patients'];
  const isProtectedRoute = protectedRoutes.some(route => pathname.startsWith(route));

  // If it's a protected route, check for authentication
  // Note: In a real app, you'd verify the Firebase auth token here
  // For this demo, we'll check if user came from signin page or has been authenticated
  if (isProtectedRoute && pathname !== '/signin') {
    // In production, you would verify Firebase ID token here
    // For now, we'll let the client-side auth handle redirects
    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/assistant/:path*', '/patients/:path*'],
};