import { Photo } from '@/components/Photo'
import { PageEnd } from '@/components/Promos'
import { Lines, Pagination } from '@/components/Sections'
import { pageParam } from '@/lib/format'
import { listArticles, thumbOf } from '@/lib/queries'
import { pageMeta } from '@/lib/seo'
import Link from 'next/link'
import { notFound } from 'next/navigation'

type P = { searchParams: Promise<{ page?: string }> }
const LEAD = '理念、文化、日々の手仕事。企業や店舗を訪ね、その場所に流れる時間と、そこで働く人の思いを伝えます。'
export async function generateMetadata({ searchParams }: P) {
  const page = pageParam((await searchParams).page)
  return pageMeta({ title: `特集記事${page > 1 ? `（${page}ページ目）` : ''}`, path: page > 1 ? `/feature?page=${page}` : '/feature', description: LEAD })
}
export default async function Page({ searchParams }: P) {
  const page = pageParam((await searchParams).page)
  const { docs, totalPages } = await listArticles('features', { page, limit: 6 })
  if (page > 1 && !docs.length) notFound()
  return (
    <>
      <div className="wrap wrap--rows">
        <header className="phead phead--feature"><h1>特集記事</h1><p>{LEAD}</p></header>
        {docs.length ? (
          <div className="rows">
            {docs.map((d, i) => (
              <article key={d.id}><Link href={`/feature/${d.slug}`}>
                <div className="rows__pic">
                  <Photo media={thumbOf(d)} sizes="(min-width: 1260px) 616px, 55vw" priority={i < 2} alt="" />
                  <p>{d.companyName}</p>
                </div>
                <div>
                  <h2><Lines text={d.title} /></h2>
                  <p className="rows__text">{d.excerpt}</p>
                </div>
              </Link></article>
            ))}
          </div>
        ) : <p className="empty">特集記事は準備中です。公開までお待ちください。</p>}
        <Pagination page={page} totalPages={totalPages} path="/feature" />
      </div>
      <PageEnd />
    </>
  )
}
