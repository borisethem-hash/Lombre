import { Photo } from '@/components/Photo'
import { PageEnd, Promos } from '@/components/Promos'
import { CardGrid, Lines, SectionHead, Who } from '@/components/Sections'
import { qaExcerpt } from '@/lib/excerpt'
import { getCategories, getHome, getPopular, getRecommended, listArticles, pickArticles, rel } from '@/lib/queries'
import { pageMeta } from '@/lib/seo'
import { SITE_NAME } from '@/lib/site'
import type { Interview, Media } from '@/payload-types'
import Link from 'next/link'

export async function generateMetadata() {
  return { ...(await pageMeta({ path: '/' })), title: { absolute: `${SITE_NAME}｜人の輪郭を、光と影で。` } }
}

const asCards = (docs: Interview[]) => docs.map((doc) => ({ type: 'interviews' as const, doc }))
const ENTRIES = [['/feature', '特集記事'], ['/photographers-eye', 'Photographer’s Eye'], ['/about', 'L’ombreについて']] as const

export default async function Home() {
  const [home, categories] = await Promise.all([getHome(), getCategories()])
  const [picked] = await pickArticles('interviews', home.main ? [home.main as number] : [])
  const main = picked ?? (await listArticles('interviews', { limit: 1 })).docs[0]
  const [popular, recommended] = await Promise.all([
    home.showPopular ? getPopular(3, main?.id) : [],
    home.showRecommended ? getRecommended() : [],
  ])
  const qa = main ? qaExcerpt(main.body) : []
  const href = main && `/interview/${main.slug}`

  return (
    <>
      <h1 className="sr">L’ombre — 人物インタビューと写真のWebメディア</h1>
      {/* PCは「写真｜ジャンル」「本文｜3つの入口」の2列、スマートフォンは1列（3つの入口は人気記事の下） */}
      <div className="top wrap">
        {main && (
          <Link href={href} className="top__pic">
            <Photo media={rel<Media>(main.mainImage)} sizes="(min-width: 1260px) 762px, (min-width: 960px) 62vw, 100vw" priority />
          </Link>
        )}
        <nav className="genres" aria-label="ジャンル別">
          <ul>{categories.map((c) => <li key={c.id}><Link href={`/category/${c.slug}`}>{c.name}</Link></li>)}</ul>
        </nav>
        {main && (
          <article className="top__main">
            <Who company={main.company} name={main.personName} />
            <h2><Link href={href}><Lines text={main.title} /></Link></h2>
            <div className="top__qa">
              {qa.length
                ? <dl>{qa.map(({ q, a }) => <div key={q}><dt>{q}</dt><dd>{a}</dd></div>)}</dl>
                : <p>{main.excerpt}</p>}
              <Link href={href} className="btn btn--sm" aria-label={`${main.personName}のインタビューを読む`}>続きを読む</Link>
            </div>
          </article>
        )}
        <nav className="entries" aria-label="コンテンツ">
          <ul>{ENTRIES.map(([to, label]) => <li key={to}><Link href={to}>{label}</Link></li>)}</ul>
        </nav>
        <hr className="top__rule" />
        {popular.length > 0 && <section className="top__popular"><SectionHead>人気記事</SectionHead><CardGrid items={asCards(popular)} /></section>}
      </div>
      {recommended.length > 0 && <section className="sec wrap"><SectionHead>今週のおすすめ</SectionHead><CardGrid items={asCards(recommended)} /></section>}
      <Promos />
      <PageEnd />
    </>
  )
}
