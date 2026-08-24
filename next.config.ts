import type { NextConfig } from 'next'

const serverUrl = process.env.NEXT_PUBLIC_SERVER_URL ?? ''
const isStagingOrPreview = serverUrl.includes('staging') || serverUrl.includes('preview-')

const nextConfig: NextConfig = {
  output: 'standalone',
  async headers() {
    if (!isStagingOrPreview) return []
    return [
      {
        source: '/:path*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
      },
    ]
  },
}

export default nextConfig
