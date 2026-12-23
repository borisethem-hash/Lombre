import { PageEnd } from '@/components/Promos'
import { Breadcrumbs, CardGrid, Pagination } from '@/components/Sections'
import { pageParam } from '@/lib/format'
import { listArticles } from '@/lib/queries'
import { pageMeta } from '@/lib/seo'
import { notFound } from 'next/navigation'

type P = { searchParams: Promise<{ page?: string }> }
const LEAD = 'ファインダー越しに見えた、その人の輪郭。カメラマン自身の言葉で、撮影の日のこと、写真に込めた意図を綴ります。'
export async function generateMetadata({ searchParams }: P) {
  const page = pageParam((await searchParams).page)
  return pageMeta({ title: `Photographer’s Eye${page > 1 ? `（${page}ページ目）` : ''}`, path: page > 1 ? `/photographers-eye?page=${page}` : '/photographers-eye', description: LEAD })
}
export default async function Page({ searchParams }: P) {
  const page = pageParam((await searchParams).page)
  const { docs, totalPages } = await listArticles('photographers-eye', { page, limit: 12 })
  if (page > 1 && !docs.length) notFound()
  return (
    <>
      <Breadcrumbs items={[{ label: 'Photographer’s Eye' }]} />
      <div className="wrap">
        <header className="phead"><h1><span lang="en">Photographer’s Eye</span><small>カメラマンの視点</small></h1><p>{LEAD}</p></header>
        <h2 className="sr">記事一覧</h2>
        {docs.length ? <CardGrid items={docs.map((doc) => ({ type: 'photographers-eye' as const, doc }))} priorityCount={3} /> : <p className="empty">記事は準備中です。公開までお待ちください。</p>}
        <Pagination page={page} totalPages={totalPages} path="/photographers-eye" />
      </div>
      <PageEnd />
    </>
  )
}
