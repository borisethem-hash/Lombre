import { ArticleBody } from '@/components/ArticleBody'
import { Gallery } from '@/components/Gallery'
import { Photo } from '@/components/Photo'
import { PageEnd } from '@/components/Promos'
import { Breadcrumbs, CardGrid, JsonLd, Lines, SectionHead } from '@/components/Sections'
import { Share } from '@/components/Share'
import { ViewTracker } from '@/components/Trackers'
import { formatDate } from '@/lib/format'
import { getArticle, getManualRelated, pickArticles, rel } from '@/lib/queries'
import { articleJsonLd, articleMeta } from '@/lib/seo'
import { SITE_URL } from '@/lib/site'
import type { Media } from '@/payload-types'
import Link from 'next/link'
import { notFound } from 'next/navigation'

type P = { params: Promise<{ slug: string }> }
export const generateStaticParams = () => []
export async function generateMetadata({ params }: P) {
  const a = await getArticle('photographers-eye', (await params).slug)
  return a ? articleMeta('photographers-eye', a) : {}
}

export default async function Page({ params }: P) {
  const a = await getArticle('photographers-eye', (await params).slug)
  if (!a) notFound()
  const [[interview], related] = await Promise.all([pickArticles('interviews', a.interview ? [a.interview] : []), getManualRelated(a.related)])
  const photographer = rel(a.photographer)
  const photos = (a.photos ?? []).flatMap((p) => { const media = rel<Media>(p.image); return media ? [{ media, caption: p.caption || media.caption }] : [] })
  return (
    <>
      <Breadcrumbs items={[{ label: 'Photographer’s Eye', href: '/photographers-eye' }, { label: a.personName }]} />
      <article className="eye wrap">
        <div className="eye__pic">
          <Photo media={rel<Media>(a.mainImage)} sizes="(min-width: 960px) 620px, 100vw" priority className="shade shade--on" />
          <p className="credit">{photographer && <>Photo: {photographer.name}</>}{a.credit && <span>{a.credit}</span>}</p>
          {interview && <Link href={`/interview/${interview.slug}`} className="btn">{interview.personName}のインタビューを読む</Link>}
        </div>
        <div className="eye__text">
          <p className="cat">Photographer’s Eye</p>
          <h1><Lines text={a.title} /></h1>
          <p className="who who--lg"><b>{a.personName}</b>{a.company && <span>{a.company}</span>}</p>
          <p className="ahead__meta"><time dateTime={a.publishedAt ?? undefined}>{formatDate(a.publishedAt)}</time>{photographer && <span>写真・文：{photographer.name}</span>}</p>
          <ArticleBody blocks={a.body} />
          {photographer?.bio && (
            <aside className="profile profile--line" aria-labelledby="ph-h">
              {rel<Media>(photographer.photo) && <Photo media={rel<Media>(photographer.photo)} ratio="1 / 1" sizes="100px" />}
              <div><h2 id="ph-h"><span lang="en">Photographer</span></h2><p><b>{photographer.name}</b></p><p>{photographer.bio}</p></div>
            </aside>
          )}
        </div>
        {photos.length > 0 && <section className="eye__photos" aria-label="その他の写真"><Gallery photos={photos} /></section>}
        <footer className="eye__foot">
          <Share url={`${SITE_URL}/photographers-eye/${a.slug}`} title={a.title} />
          <p className="center"><Link href="/photographers-eye" className="btn">Photographer’s Eye一覧へ戻る</Link></p>
        </footer>
      </article>
      {related.length > 0 && <section className="sec wrap"><SectionHead en="Related" ja="関連記事" /><CardGrid items={related} /></section>}
      <PageEnd />
      <ViewTracker type="photographers-eye" id={a.id} title={a.title} category="Photographer’s Eye" />
      <JsonLd data={articleJsonLd('photographers-eye', a)} />
    </>
  )
}
