import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // These are public paths that don't require authentication
  const publicPaths = ['/login', '/signup', '/'];

  // Check if the current path is a public one
  const isPublicPath = publicPaths.includes(pathname);

  // Attempt to get the authentication token from cookies
  const token = request.cookies.get('firebase-auth-token');

  // If the user is trying to access a protected route without a token, redirect to login
  if (!isPublicPath && !token) {
    return NextResponse.redirect(new URL('/login', request.url));
  }
  
  // If the user is on a public path (like login or signup) but is already authenticated, redirect to home
  if (isPublicPath && token) {
    // Exception for the root path, which might be a landing page.
    if (pathname === '/') {
        return NextResponse.redirect(new URL('/home', request.url));
    }
     // Allow access to public paths if no token, but if there is a token, redirect from login/signup
    if(pathname === '/login' || pathname === '/signup') {
        return NextResponse.redirect(new URL('/home', request.url));
    }
  }
  
  // If no other conditions are met, allow the request to proceed
  return NextResponse.next();
}

export const config = {
  // Match all paths except for API routes, static files, and images
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
