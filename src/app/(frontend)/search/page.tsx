import { Breadcrumbs, CardGrid } from '@/components/Sections'
import { getSettings, search } from '@/lib/queries'
import { pageMeta } from '@/lib/seo'
import { notFound } from 'next/navigation'

export const generateMetadata = () => pageMeta({ title: '記事検索', path: '/search', noindex: true })
export default async function Page({ searchParams }: { searchParams: Promise<{ q?: string | string[] }> }) {
  if (!(await getSettings()).showSearch) notFound()
  const raw = (await searchParams).q
  const q = String(Array.isArray(raw) ? raw[0] : raw ?? '').slice(0, 100).trim()
  const items = q ? await search(q) : []
  return (
    <>
      <Breadcrumbs items={[{ label: '記事検索' }]} />
      <div className="wrap searchpage">
        <header className="phead"><h1><span lang="en">Search</span><small>記事検索</small></h1></header>
        <form action="/search" role="search" className="searchform">
          <label htmlFor="q">人物名・企業名・記事タイトル・カテゴリー・キーワード</label>
          <div><input id="q" name="q" type="search" defaultValue={q} maxLength={100} required /><button className="btn btn--solid">検索する</button></div>
        </form>
        {q && <h2 className="searchpage__r">「{q}」の検索結果：{items.length}件</h2>}
        {q && !items.length && <p className="empty">一致する記事が見つかりませんでした。別の言葉や、より短い言葉でお試しください。</p>}
        {items.length > 0 && <CardGrid items={items} />}
      </div>
    </>
  )
}
