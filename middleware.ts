import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

const locales = ["ar", "fr"]

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Check if pathname already has a valid locale
  const hasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  )

  if (hasLocale) return NextResponse.next()

  // Skip static files and API routes
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.includes(".") // static files like .png, .svg, etc.
  ) {
    return NextResponse.next()
  }

  // Redirect / to /ar
  const url = request.nextUrl.clone()
  url.pathname = `/ar${pathname}`
  return NextResponse.redirect(url)
}

export const config = {
  matcher: ["/((?!_next|api|favicon.ico).*)"],
}
