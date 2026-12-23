import { Breadcrumbs } from '@/components/Sections'
import { db } from '@/lib/queries'
import { pageMeta } from '@/lib/seo'

export const generateMetadata = () => pageMeta({ title: '個人情報保護方針', path: '/privacy', description: 'L’ombreにおける個人情報の取り扱いについて。' })
export default async function Page() {
  const p = await (await db()).findGlobal({ slug: 'privacy' })
  return (
    <>
      <Breadcrumbs items={[{ label: '個人情報保護方針' }]} />
      <div className="guide">
        <h1 className="ptitle">個人情報保護方針</h1>
        {p.lead && <p className="guide__lead">{p.lead}</p>}
        <div className="terms">{(p.sections ?? []).map((s) => <section key={s.id}><h2>{s.heading}</h2><p>{s.body}</p></section>)}</div>
        {p.enactedAt && <p className="right">{p.enactedAt}</p>}
      </div>
    </>
  )
}
