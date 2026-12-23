import { ArticleBody } from '@/components/ArticleBody'
import { Photo } from '@/components/Photo'
import { PageEnd, Promos } from '@/components/Promos'
import { CardGrid, Credits, JsonLd, Lines, SectionHead } from '@/components/Sections'
import { Share } from '@/components/Share'
import { ViewTracker } from '@/components/Trackers'
import { getArticle, getEyeFor, getHome, getRecommended, getRelated, rel, rels } from '@/lib/queries'
import { articleJsonLd, articleMeta } from '@/lib/seo'
import { SITE_URL } from '@/lib/site'
import type { Media, Tag } from '@/payload-types'
import Link from 'next/link'
import { notFound } from 'next/navigation'

type P = { params: Promise<{ slug: string }> }
export const generateStaticParams = () => []
export async function generateMetadata({ params }: P) {
  const a = await getArticle('interviews', (await params).slug)
  return a ? articleMeta('interviews', a) : {}
}

export default async function Page({ params }: P) {
  const a = await getArticle('interviews', (await params).slug)
  if (!a) notFound()
  const [eye, home, rec] = await Promise.all([getEyeFor(a.id), getHome(), getRecommended()])
  const recommended = home.showRecommended ? rec.filter((d) => d.id !== a.id).slice(0, 3) : []
  // 「今週のおすすめ」に出る記事は、関連記事の自動表示から外して重複を避ける
  const related = await getRelated(a, recommended.map((d) => d.id))
  const portrait = rel<Media>(a.portrait)
  const url = `${SITE_URL}/interview/${a.slug}`
  return (
    <>
      <article className="article wrap">
        <Photo media={rel<Media>(a.mainImage)} sizes="(min-width: 1260px) 1176px, 100vw" priority className="article__pic" />
        <div className="article__bar">
          <p className="who who--lg">{a.company && <span>{a.company}</span>}{a.jobTitle && <span>{a.jobTitle}</span>}<b>{a.personName}</b></p>
          <Share url={url} title={a.title} />
          {a.shortProfile && (
            <aside className="profile" aria-labelledby="profile-h">
              {portrait && <Photo media={portrait} ratio="4 / 5" sizes="80px" />}
              <div><p id="profile-h" className="profile__h">Short Profile</p><p>{a.shortProfile}</p></div>
            </aside>
          )}
        </div>
        <h1 className="article__h1"><Lines text={a.title} /></h1>
        <ArticleBody blocks={a.body} layout="interview" />
        <footer className="article__foot">
          <Credits publishedAt={a.publishedAt} writer={rel(a.writer)?.name} photographer={rel(a.photographer)?.name} tags={rels<Tag>(a.tags)} />
          <Share url={url} title={a.title} native />
          <p className="article__links">
            <Link href="/interview" className="btn btn--md">記事一覧へ</Link>
            {eye && <Link href={`/photographers-eye/${eye.slug}`} className="btn btn--md">Photographer’s Eyeへ</Link>}
          </p>
        </footer>
      </article>
      {related.length > 0 && <section className="sec wrap"><SectionHead>関連記事</SectionHead><CardGrid items={related} /></section>}
      {recommended.length > 0 && <section className="sec wrap"><SectionHead>今週のおすすめ</SectionHead><CardGrid items={recommended.map((doc) => ({ type: 'interviews' as const, doc }))} /></section>}
      <Promos />
      <PageEnd />
      <ViewTracker type="interviews" id={a.id} title={a.title} category={rel(a.category)?.name} />
      <JsonLd data={articleJsonLd('interviews', a)} />
    </>
  )
}
