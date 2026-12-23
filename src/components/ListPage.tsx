import { listArticles } from '@/lib/queries'
import type { Where } from 'payload'
import { notFound } from 'next/navigation'
import { PageEnd, Promos } from './Promos'
import { Breadcrumbs, CardGrid, CategoryTabs, Pagination } from './Sections'

/** 最新記事一覧とカテゴリー別一覧の共通レイアウト */
export async function InterviewList({ page, path, title, titleJa, current, where }: { page: number; path: string; title: string; titleJa: string; current?: string; where?: Where }) {
  const { docs, totalPages } = await listArticles('interviews', { page, limit: 12, where })
  if (page > 1 && !docs.length) notFound()
  return (
    <>
      <Breadcrumbs items={current ? [{ label: '最新記事', href: '/interview' }, { label: title }] : [{ label: titleJa }]} />
      <div className="wrap">
        <header className="phead"><h1><span lang="en">{title}</span><small>{titleJa}</small></h1></header>
        <CategoryTabs current={current} />
        <h2 className="sr">記事一覧</h2>
        {docs.length
          ? <CardGrid items={docs.map((doc) => ({ type: 'interviews' as const, doc }))} priorityCount={3} />
          : <p className="empty">このカテゴリーの記事は準備中です。ほかのカテゴリーもぜひご覧ください。</p>}
        <Pagination page={page} totalPages={totalPages} path={path} />
      </div>
      <Promos />
      <PageEnd />
    </>
  )
}
