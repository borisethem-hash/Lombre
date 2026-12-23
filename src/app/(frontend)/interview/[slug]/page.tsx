import { ArticleBody } from '@/components/ArticleBody'
import { Photo } from '@/components/Photo'
import { PageEnd, Promos } from '@/components/Promos'
import { Breadcrumbs, CardGrid, JsonLd, Lines, SectionHead } from '@/components/Sections'
import { Share } from '@/components/Share'
import { ViewTracker } from '@/components/Trackers'
import { formatDate } from '@/lib/format'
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
  const category = rel(a.category)
  const writer = rel(a.writer)
  const photographer = rel(a.photographer)
  const portrait = rel<Media>(a.portrait)
  return (
    <>
      <Breadcrumbs items={[{ label: '最新記事', href: '/interview' }, ...(category ? [{ label: category.name, href: `/category/${category.slug}` }] : []), { label: a.personName }]} />
      <article>
        <header className="ahead wrap">
          <Photo media={rel<Media>(a.mainImage)} sizes="(min-width: 1360px) 1280px, 100vw" priority className="ahead__pic shade shade--on" />
          <div className="ahead__text">
            {category && <p className="cat"><Link href={`/category/${category.slug}`}>{category.name}</Link></p>}
            <h1><Lines text={a.title} /></h1>
            <p className="who who--lg"><b>{a.personName}</b><span>{[a.company, a.jobTitle].filter(Boolean).join('　')}</span></p>
            <p className="ahead__meta">
              <time dateTime={a.publishedAt ?? undefined}>{formatDate(a.publishedAt)}</time>
              {writer && <span>文：{writer.name}</span>}{photographer && <span>写真：{photographer.name}</span>}
            </p>
          </div>
          {a.shortProfile && (
            <aside className="profile" aria-labelledby="profile-h">
              {portrait && <Photo media={portrait} ratio="4 / 5" sizes="140px" />}
              <div><h2 id="profile-h" lang="en">Short Profile</h2><p>{a.shortProfile}</p></div>
            </aside>
          )}
        </header>
        <ArticleBody blocks={a.body} />
        <footer className="afoot">
          {rels<Tag>(a.tags).length > 0 && <ul className="tags" aria-label="タグ">{rels<Tag>(a.tags).map((t) => <li key={t.id}>#{t.name}</li>)}</ul>}
          <Share url={`${SITE_URL}/interview/${a.slug}`} title={a.title} />
          {eye && (
            <Link href={`/photographers-eye/${eye.slug}`} className="mutual">
              <Photo media={rel<Media>(eye.thumbnail) ?? rel<Media>(eye.mainImage)} ratio="1 / 1" sizes="200px" alt="" />
              <div><p className="cat">Photographer’s Eye</p><p className="mutual__t"><Lines text={eye.title} /></p><span className="more">カメラマンの視点を読む</span></div>
            </Link>
          )}
          <p className="center"><Link href="/interview" className="btn">記事一覧へ戻る</Link></p>
        </footer>
      </article>
      {related.length > 0 && <section className="sec wrap"><SectionHead en="Related" ja="関連記事" /><CardGrid items={related} /></section>}
      {recommended.length > 0 && <section className="sec wrap"><SectionHead en="Recommended" ja="今週のおすすめ" /><CardGrid items={recommended.map((doc) => ({ type: 'interviews' as const, doc }))} /></section>}
      <Promos />
      <PageEnd />
      <ViewTracker type="interviews" id={a.id} title={a.title} category={category?.name} />
      <JsonLd data={articleJsonLd('interviews', a)} />
    </>
  )
}
