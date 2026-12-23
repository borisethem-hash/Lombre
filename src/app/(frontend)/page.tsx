import { Photo } from '@/components/Photo'
import { PageEnd, Promos } from '@/components/Promos'
import { CardGrid, Lines, SectionHead } from '@/components/Sections'
import { getCategories, getHome, getPopular, getRecommended, getSettings, listArticles, pickArticles, rel } from '@/lib/queries'
import { pageMeta } from '@/lib/seo'
import { SITE_NAME } from '@/lib/site'
import type { Interview, Media } from '@/payload-types'
import Link from 'next/link'

export async function generateMetadata() {
  return { ...(await pageMeta({ path: '/' })), title: { absolute: `${SITE_NAME}｜人の輪郭を、光と影で。` } }
}

const asCards = (docs: Interview[]) => docs.map((doc) => ({ type: 'interviews' as const, doc }))

export default async function Home() {
  const [home, settings, categories] = await Promise.all([getHome(), getSettings(), getCategories()])
  const [picked] = await pickArticles('interviews', home.main ? [home.main as number] : [])
  const main = picked ?? (await listArticles('interviews', { limit: 1 })).docs[0]
  const [popular, recommended] = await Promise.all([
    home.showPopular ? getPopular(3, main?.id) : [],
    home.showRecommended ? getRecommended() : [],
  ])

  return (
    <>
      <h1 className="sr">L’ombre — 人物インタビューと写真のWebメディア</h1>
      <section className="hero wrap" aria-label="メインインタビュー">
        {main && (
          <article className="hero__main">
            <Link href={`/interview/${main.slug}`}>
              <div className="hero__pic">
                <Photo media={rel<Media>(main.mainImage)} sizes="(min-width: 1120px) 860px, 100vw" priority className="shade shade--on" alt="" />
                <p className="hero__name"><span>{main.personName}</span></p>
              </div>
              <div className="hero__text">
                <h2><Lines text={main.title} /></h2>
                <p className="who"><b>{main.personName}</b>{main.company && <span>{main.company}</span>}</p>
                <p className="hero__excerpt">{main.excerpt}</p>
                <span className="more">インタビューを読む</span>
              </div>
            </Link>
          </article>
        )}
        <div className="hero__side">
          {settings.tagline && <p className="tate">{settings.tagline}</p>}
          <nav className="genres" aria-label="ジャンル別">
            <ul>{categories.map((c) => <li key={c.id}><Link href={`/category/${c.slug}`}><span lang="en">{c.name}</span><small>{c.nameJa}</small></Link></li>)}</ul>
          </nav>
        </div>
      </section>

      {popular.length > 0 && (
        <section className="sec wrap"><SectionHead en="Popular" ja="人気記事" href="/interview" /><CardGrid items={asCards(popular)} /></section>
      )}
      {recommended.length > 0 && (
        <section className="sec wrap"><SectionHead en="Recommended" ja="今週のおすすめ" /><CardGrid items={asCards(recommended)} /></section>
      )}
      <Promos />
      <section className="aboutlink">
        <div className="wrap">
          <p>{settings.description}</p>
          <Link href="/about" className="btn">L’ombreについて</Link>
        </div>
      </section>
      <PageEnd />
    </>
  )
}
