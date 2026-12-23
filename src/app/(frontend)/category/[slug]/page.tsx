import { InterviewList } from '@/components/ListPage'
import { pageParam } from '@/lib/format'
import { getCategories } from '@/lib/queries'
import { pageMeta } from '@/lib/seo'
import { notFound } from 'next/navigation'

type P = { params: Promise<{ slug: string }>; searchParams: Promise<{ page?: string }> }
const find = async (slug: string) => (await getCategories()).find((c) => c.slug === slug) ?? notFound()

export async function generateMetadata({ params, searchParams }: P) {
  const c = await find((await params).slug)
  const page = pageParam((await searchParams).page)
  const path = `/category/${c.slug}`
  return pageMeta({ title: `${c.name}の記事一覧${page > 1 ? `（${page}ページ目）` : ''}`, path: page > 1 ? `${path}?page=${page}` : path, description: `${c.name}${c.nameJa ? `（${c.nameJa}）` : ''}の分野で活躍する人物へのインタビュー記事一覧。` })
}
export default async function Page({ params, searchParams }: P) {
  const c = await find((await params).slug)
  return <InterviewList page={pageParam((await searchParams).page)} path={`/category/${c.slug}`} title={c.name} titleJa={c.nameJa ?? 'カテゴリー'} current={c.slug} where={{ category: { equals: c.id } }} />
}
