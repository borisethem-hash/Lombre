import { ArticleBody } from '@/components/ArticleBody'
import { Gallery } from '@/components/Gallery'
import { Photo } from '@/components/Photo'
import { CardGrid, Credits, JsonLd, Lines, SectionHead, SnsLinks, Who } from '@/components/Sections'
import { Share } from '@/components/Share'
import { ViewTracker } from '@/components/Trackers'
import { getArticle, getManualRelated, pickArticles, rel, rels } from '@/lib/queries'
import { articleJsonLd, articleMeta } from '@/lib/seo'
import { SITE_URL } from '@/lib/site'
import type { Media, Tag } from '@/payload-types'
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
  const main = rel<Media>(a.mainImage)
  const photos = (a.photos ?? []).flatMap((p) => { const media = rel<Media>(p.image); return media ? [{ media, caption: p.caption || media.caption }] : [] })
  return (
    <>
      <article className="wrap">
        <div className="eye">
          <Photo media={main} ratio={main?.width && main.height ? `${Math.max(main.width / main.height, 593 / 678)}` : '593 / 678'} sizes="(min-width: 1260px) 593px, (min-width: 960px) 50vw, 100vw" priority className="eye__pic" />
          <div className="eye__text">
            <h1><Lines text={a.title} /></h1>
            <Who company={a.company} name={a.personName} />
            <ArticleBody blocks={a.body} layout="eye" />
            {photographer?.bio && <p className="eye__by"><b>{photographer.name}</b>{photographer.role && `（${photographer.role}）`}<br />{photographer.bio}</p>}
            <Credits publishedAt={a.publishedAt} photographer={photographer?.name} credit={a.credit} tags={rels<Tag>(a.tags)} />
          </div>
          {interview && <p className="eye__btn"><Link href={`/interview/${interview.slug}`} className="btn btn--person">この人物の取材記事へ</Link></p>}
        </div>
        {photos.length > 0 && <section className="eye__photos" aria-label="その他の写真"><Gallery photos={photos} /></section>}
        <footer className="eye__foot">
          <Share url={`${SITE_URL}/photographers-eye/${a.slug}`} title={a.title} native />
          <p className="center"><Link href="/photographers-eye" className="btn btn--eye">Photographer’s Eye 一覧へ</Link></p>
        </footer>
      </article>
      {related.length > 0 && <section className="sec wrap"><SectionHead>関連記事</SectionHead><CardGrid items={related} /></section>}
      <SnsLinks />
      <ViewTracker type="photographers-eye" id={a.id} title={a.title} category="Photographer’s Eye" />
      <JsonLd data={articleJsonLd('photographers-eye', a)} />
    </>
  )
}
