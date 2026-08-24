import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'

const LEGACY_HOSTS = new Set(['genmedhahub.com', 'www.genmedhahub.com'])

export function middleware(request: NextRequest) {
  const host = request.headers.get('host')?.split(':')[0]?.toLowerCase() ?? ''
  if (LEGACY_HOSTS.has(host)) {
    const url = request.nextUrl.clone()
    url.protocol = 'https:'
    url.host = 'genmedha.in'
    url.port = ''
    return NextResponse.redirect(url, 301)
  }
  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}
