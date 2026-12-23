import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'
import { ON_VERCEL, SAMPLE_DIR, SAMPLE_MODE } from './src/lib/deploy'

const dirname = path.dirname(fileURLToPath(import.meta.url))

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // 自動テスト時だけ、テスト用の記事が .next に書き残されないようにする
  experimental: { isrFlushToDisk: process.env.E2E !== 'true' },
  images: {
    formats: ['image/avif', 'image/webp'],
    localPatterns: [{ pathname: '/api/media/file/**' }],
    deviceSizes: [390, 640, 828, 1080, 1440, 1920, 2560],
    qualities: [75, 85],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  async headers() {
    return [{
      source: '/:path*',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'Content-Security-Policy', value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'" },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
        // 架空のサンプル記事が検索結果に載らないようにする
        ...(SAMPLE_MODE ? [{ key: 'X-Robots-Tag', value: 'noindex' }] : []),
      ],
    }]
  },
  // 自動検出されない実行時ファイル（OS別のネイティブ部品、サンプルデータ）を Vercel の関数に同梱する
  outputFileTracingIncludes: ON_VERCEL
    ? {
        '/**': ['./node_modules/@libsql/linux-x64-gnu/**', './node_modules/@img/sharp-linux-x64/**', './node_modules/@img/sharp-libvips-linux-x64/**', ...(SAMPLE_MODE ? [`./${SAMPLE_DIR}/lombre.db`] : [])],
        ...(SAMPLE_MODE ? { '/api/**': [`./${SAMPLE_DIR}/media/**`] } : {}),
      }
    : undefined,
  turbopack: { root: path.resolve(dirname) },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
