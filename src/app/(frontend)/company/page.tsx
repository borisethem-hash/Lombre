import { Breadcrumbs } from '@/components/Sections'
import { db } from '@/lib/queries'
import { pageMeta } from '@/lib/seo'

export const generateMetadata = () => pageMeta({ title: '運営者情報', path: '/company', description: 'L’ombreの運営者情報。' })
export default async function Page() {
  const c = await (await db()).findGlobal({ slug: 'company' })
  return (
    <>
      <Breadcrumbs items={[{ label: '運営者情報' }]} />
      <div className="guide">
        <h1 className="ptitle">運営者情報</h1>
        <dl className="table">{(c.rows ?? []).map((r) => <div key={r.id}><dt>{r.label}</dt><dd>{r.value}</dd></div>)}</dl>
      </div>
    </>
  )
}
