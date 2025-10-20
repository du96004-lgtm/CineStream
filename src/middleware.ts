import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const publicPaths = ['/login', '/signup', '/'];

  const isPublicPath = publicPaths.includes(pathname);

  const token = request.cookies.get('firebase-auth-token');

  if (!isPublicPath && !token) {
    return NextResponse.redirect(new URL('/login', request.url));
  }
  
  if (isPublicPath && token && pathname !== '/') {
    return NextResponse.redirect(new URL('/home', request.url));
  }

  if (pathname === '/' && token) {
    return NextResponse.redirect(new URL('/home', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
