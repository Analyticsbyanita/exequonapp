import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  // Check if user is accessing protected routes
  const isProtectedRoute = request.nextUrl.pathname.startsWith('/dashboard')
  const userId = request.cookies.get('exequon-user-id')?.value

  if (isProtectedRoute && !userId) {
    // Redirect to login if accessing protected route without auth
    return NextResponse.redirect(new URL('/auth/login', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/dashboard/:path*'],
}







