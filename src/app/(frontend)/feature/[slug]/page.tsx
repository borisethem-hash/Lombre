import { ArticleBody } from '@/components/ArticleBody'
import { Gallery } from '@/components/Gallery'
import { Photo } from '@/components/Photo'
import { PageEnd } from '@/components/Promos'
import { CardGrid, Credits, JsonLd, Lines, SectionHead } from '@/components/Sections'
import { Share } from '@/components/Share'
import { ViewTracker } from '@/components/Trackers'
import { getArticle, getManualRelated, rel, rels } from '@/lib/queries'
import { articleJsonLd, articleMeta } from '@/lib/seo'
import { SITE_URL } from '@/lib/site'
import type { Media, Tag } from '@/payload-types'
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
  const url = `${SITE_URL}/feature/${a.slug}`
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
      <article className="article article--feature wrap">
        <Photo media={rel<Media>(a.mainImage)} sizes="(min-width: 1260px) 1177px, 100vw" priority className="article__pic" />
        <div className="article__bar">
          <p className="who who--lg"><b>{a.companyName}</b></p>
          <Share url={url} title={a.title} />
        </div>
        <h1 className="article__h1"><Lines text={a.title} /></h1>
        <ArticleBody blocks={a.body} layout="feature" />
        {gallery.length > 0 && <section className="article__gallery" aria-label="写真ギャラリー"><Gallery photos={gallery.map((m) => ({ media: m, caption: m.caption }))} /></section>}
        <section className="panel info" aria-labelledby="info-h">
          <h2 id="info-h">会社情報</h2>
          <dl>{info.filter(([, v]) => v).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </section>
        <footer className="article__foot">
          <Credits publishedAt={a.publishedAt} writer={rel(a.writer)?.name} photographer={rel(a.photographer)?.name} tags={rels<Tag>(a.tags)} />
          <Share url={url} title={a.title} native />
          <p className="center"><Link href="/feature" className="btn btn--md">特集記事一覧へ</Link></p>
        </footer>
        <Link href="/contact?type=feature" className="panel panel--link" data-cta="特集記事掲載依頼">特集依頼はこちら</Link>
      </article>
      {related.length > 0 && <section className="sec wrap"><SectionHead>関連記事</SectionHead><CardGrid items={related} /></section>}
      <PageEnd />
      <ViewTracker type="features" id={a.id} title={a.title} category="特集記事" />
      <JsonLd data={articleJsonLd('features', a)} />
    </>
  )
}
