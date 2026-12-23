import type { Metadata } from 'next'
import type { Interview, Media } from '@/payload-types'
import { getSettings, rel, type Article } from './queries'
import { PATHS, SITE_NAME, SITE_URL, type ArticleSlug } from './site'

const oneLine = (s: string) => s.replace(/\s*\n\s*/g, '')
const ogImage = (m?: Media) => {
  const url = m?.sizes?.og?.url ?? m?.url
  return url ? [{ url: new URL(url, SITE_URL).href, width: m?.sizes?.og?.width ?? m?.width ?? 1200, height: m?.sizes?.og?.height ?? m?.height ?? 630, alt: m?.alt }] : undefined
}

export async function pageMeta(o: { title?: string; description?: string | null; path: string; image?: Media; article?: Article; noindex?: boolean }): Promise<Metadata> {
  const s = await getSettings()
  const description = oneLine(o.description || s.description)
  const images = ogImage(o.image ?? rel<Media>(s.ogImage)) ?? [{ url: '/og-default.png', width: 1200, height: 630, alt: SITE_NAME }]
  const title = o.title ? oneLine(o.title) : undefined
  return {
    title, description,
    alternates: { canonical: o.path },
    robots: o.noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      title: title ?? SITE_NAME, description, url: o.path, siteName: SITE_NAME, locale: 'ja_JP', images,
      ...(o.article
        ? { type: 'article' as const, publishedTime: o.article.publishedAt ?? undefined, modifiedTime: o.article.updatedAt }
        : { type: 'website' as const }),
    },
    twitter: { card: 'summary_large_image', title: title ?? SITE_NAME, description, images },
  }
}

export const articleMeta = (slug: ArticleSlug, a: Article) =>
  pageMeta({
    title: a.seo?.title || a.title,
    description: a.seo?.description || a.excerpt,
    path: `${PATHS[slug]}/${a.slug}`,
    image: rel<Media>(a.seo?.image) ?? rel<Media>(a.mainImage),
    article: a,
  })

export function articleJsonLd(slug: ArticleSlug, a: Article) {
  const img = rel<Media>(a.mainImage)?.url
  const url = `${SITE_URL}${PATHS[slug]}/${a.slug}`
  const writer = rel(a.writer)
  const person = slug === 'interviews' ? (a as Interview) : undefined
  return {
    '@context': 'https://schema.org', '@type': 'Article', mainEntityOfPage: url,
    headline: oneLine(a.title), description: oneLine(a.excerpt),
    image: img ? [new URL(img, SITE_URL).href] : undefined,
    datePublished: a.publishedAt, dateModified: a.updatedAt, inLanguage: 'ja',
    author: writer ? { '@type': 'Person', name: writer.name } : { '@type': 'Organization', name: SITE_NAME },
    publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL, logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo.png` } },
    about: person ? { '@type': 'Person', name: person.personName, jobTitle: person.jobTitle ?? undefined } : undefined,
  }
}
