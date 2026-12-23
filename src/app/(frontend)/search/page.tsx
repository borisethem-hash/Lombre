import { CardGrid } from '@/components/Sections'
import { getSettings, search } from '@/lib/queries'
import { pageMeta } from '@/lib/seo'
import { notFound } from 'next/navigation'

export const generateMetadata = () => pageMeta({ title: '記事検索', path: '/search', noindex: true })
export default async function Page({ searchParams }: { searchParams: Promise<{ q?: string | string[] }> }) {
  // 先に searchParams を読み、常に動的ページとして扱う（検索をオフにした状態のビルドで404に固定されないように）
  const raw = (await searchParams).q
  if (!(await getSettings()).showSearch) notFound()
  const q = String(Array.isArray(raw) ? raw[0] : raw ?? '').slice(0, 100).trim()
  const items = q ? await search(q) : []
  return (
      <div className="wrap searchpage">
        <header className="phead"><h1>記事検索</h1></header>
        <form action="/search" role="search" className="searchform">
          <label htmlFor="q">人物名・企業名・記事タイトル・カテゴリー・キーワード</label>
          <div><input id="q" name="q" type="search" defaultValue={q} maxLength={100} required /><button className="btn btn--solid">検索する</button></div>
        </form>
        {q && <h2 className="searchpage__r">「{q}」の検索結果：{items.length}件</h2>}
        {q && !items.length && <p className="empty">一致する記事が見つかりませんでした。別の言葉や、より短い言葉でお試しください。</p>}
        {items.length > 0 && <CardGrid items={items} />}
      </div>
  )
}
