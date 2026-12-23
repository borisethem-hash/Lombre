import { InterviewList } from '@/components/ListPage'
import { pageParam } from '@/lib/format'
import { pageMeta } from '@/lib/seo'

type P = { searchParams: Promise<{ page?: string }> }
export async function generateMetadata({ searchParams }: P) {
  const page = pageParam((await searchParams).page)
  return pageMeta({ title: page > 1 ? `最新記事（${page}ページ目）` : '最新記事', path: page > 1 ? `/interview?page=${page}` : '/interview', description: '様々な分野で活躍する人物へのインタビュー記事一覧。背景や考え方、経験、人生に対する姿勢を掘り下げます。' })
}
export default async function Page({ searchParams }: P) {
  return <InterviewList page={pageParam((await searchParams).page)} path="/interview" title="Interview" titleJa="最新記事" />
}
