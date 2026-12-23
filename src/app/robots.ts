import { SITE_URL } from '@/lib/site'
import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    // OGP画像の取得を妨げないよう、画像の配信パスは許可する
    rules: { userAgent: '*', allow: ['/', '/api/media/file/'], disallow: ['/admin', '/api/', '/preview', '/search', '/contact/thanks'] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
