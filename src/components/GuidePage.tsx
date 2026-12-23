import { db, rel } from '@/lib/queries'
import { pageMeta } from '@/lib/seo'
import type { Media } from '@/payload-types'
import Link from 'next/link'
import { cache } from 'react'

type Slug = 'interview-request' | 'shooting-request' | 'sponsorship'
const get = cache(async (slug: Slug) => (await db()).findGlobal({ slug, depth: 1 }))

export const guideMeta = async (slug: Slug) => {
  const g = await get(slug)
  return pageMeta({ title: g.title, description: g.lead, path: `/${slug}`, image: rel<Media>(g.image) })
}

/** 取材依頼・撮影依頼・協賛についての共通レイアウト */
export async function GuidePage({ slug, type }: { slug: Slug; type: string }) {
  const g = await get(slug)
  return (
    <div className="guide">
      <h1 className="ptitle">{g.title}</h1>
      <div className="terms">
        {g.lead && <section><h2>{g.title}</h2><p>{g.lead}</p></section>}
        {(g.sections ?? []).map((s) => <section key={s.id}><h2>{s.heading}</h2><p>{s.body}</p></section>)}
      </div>
      <p className="center"><Link href={`/contact?type=${type}`} className="btn btn--guide" data-cta={g.buttonLabel}>{g.buttonLabel}</Link></p>
    </div>
  )
}
