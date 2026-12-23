import { ArticleBody } from '@/components/ArticleBody'
import { Gallery } from '@/components/Gallery'
import { Photo } from '@/components/Photo'
import { PageEnd } from '@/components/Promos'
import { Breadcrumbs, CardGrid, JsonLd, Lines, SectionHead } from '@/components/Sections'
import { Share } from '@/components/Share'
import { ViewTracker } from '@/components/Trackers'
import { formatDate } from '@/lib/format'
import { getArticle, getManualRelated, rel, rels } from '@/lib/queries'
import { articleJsonLd, articleMeta } from '@/lib/seo'
import { SITE_URL } from '@/lib/site'
import type { Media } from '@/payload-types'
import Link from 'next/link'
import { notFound } from 'next/navigation'

type P = { params: Promise<{ slug: string }> }
export const generateStaticParams = () => []
export async function generateMetadata({ params }: P) {
  const a = await getArticle('features', (await params).slug)
  return a ? articleMeta('features', a) : {}
}

export default async function Page({ params }: P) {
  const a = await getArticle('features', (await params).slug)
  if (!a) notFound()
  const related = await getManualRelated(a.related)
  const writer = rel(a.writer)
  const photographer = rel(a.photographer)
  const gallery = rels<Media>(a.gallery)
  const c = a.companyInfo
  const info: [string, React.ReactNode][] = [
    ['名称', a.companyName],
    ['概要', c?.summary], ['所在地', c?.address], ['事業内容', c?.business],
    ...(c?.rows ?? []).map((r): [string, React.ReactNode] => [r.label, r.value]),
    ['公式サイト', c?.website && <a href={c.website} target="_blank" rel="noopener noreferrer">{c.website.replace(/^https?:\/\/|\/$/g, '')}</a>],
  ]
  return (
    <>
      <Breadcrumbs items={[{ label: '特集記事', href: '/feature' }, { label: a.companyName }]} />
      <article>
        <header className="ahead ahead--feature wrap">
          <Photo media={rel<Media>(a.mainImage)} sizes="(min-width: 1360px) 1280px, 100vw" priority className="ahead__pic shade shade--on" />
          <div className="ahead__text">
            <p className="who who--lg"><b>{a.companyName}</b></p>
            <h1><Lines text={a.title} /></h1>
            <p className="ahead__meta">
              <time dateTime={a.publishedAt ?? undefined}>{formatDate(a.publishedAt)}</time>
              {writer && <span>文：{writer.name}</span>}{photographer && <span>写真：{photographer.name}</span>}
            </p>
          </div>
          <p className="ahead__lead">{a.excerpt}</p>
        </header>
        <ArticleBody blocks={a.body} />
        {gallery.length > 0 && <section className="sec wrap"><SectionHead en="Gallery" ja="写真ギャラリー" /><Gallery photos={gallery.map((m) => ({ media: m, caption: m.caption }))} /></section>}
        <section className="sec narrow" aria-labelledby="info-h">
          <h2 id="info-h" className="h-min">会社情報</h2>
          <dl className="table">{info.filter(([, v]) => v).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </section>
        <footer className="afoot">
          <Share url={`${SITE_URL}/feature/${a.slug}`} title={a.title} />
          <p className="center"><Link href="/feature" className="btn">特集記事一覧へ戻る</Link></p>
        </footer>
      </article>
      <section className="ask wrap">
        <div><h2>特集記事への掲載について</h2><p>企業・店舗の理念や取り組みを、L’ombreの視点で取材し、写真とともにお伝えします。</p></div>
        <Link href="/contact?type=feature" className="btn btn--solid" data-cta="特集記事掲載依頼">特集記事の掲載を相談する</Link>
      </section>
      {related.length > 0 && <section className="sec wrap"><SectionHead en="Related" ja="関連記事" /><CardGrid items={related} /></section>}
      <PageEnd />
      <ViewTracker type="features" id={a.id} title={a.title} category="特集記事" />
      <JsonLd data={articleJsonLd('features', a)} />
    </>
  )
}
