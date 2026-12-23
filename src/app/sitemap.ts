import { getCategories, listArticles } from '@/lib/queries'
import { PATHS, SITE_URL, type ArticleSlug } from '@/lib/site'
import type { MetadataRoute } from 'next'

export const revalidate = 3600
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [cats, ...lists] = await Promise.all([
    getCategories(),
    ...(Object.keys(PATHS) as ArticleSlug[]).map(async (s) => (await listArticles(s, { limit: 5000 })).docs.map((d) => ({ url: `${SITE_URL}${PATHS[s]}/${d.slug}`, lastModified: d.updatedAt }))),
  ])
  const pages = ['', '/interview', '/photographers-eye', '/feature', '/about', '/interview-request', '/shooting-request', '/sponsorship', '/contact', '/privacy', '/company']
  return [...pages.map((p) => ({ url: `${SITE_URL}${p || '/'}` })), ...cats.map((c) => ({ url: `${SITE_URL}/category/${c.slug}` })), ...lists.flat()]
}
