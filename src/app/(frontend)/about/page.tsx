import { Photo } from '@/components/Photo'
import { PageEnd } from '@/components/Promos'
import { db, rel, rels } from '@/lib/queries'
import { pageMeta } from '@/lib/seo'
import type { Media, Member } from '@/payload-types'
import { cache } from 'react'

const get = cache(async () => (await db()).findGlobal({ slug: 'about', depth: 2 }))
export async function generateMetadata() {
  const a = await get()
  return pageMeta({ title: 'L’ombreについて', description: a.lead?.slice(0, 120), path: '/about', image: rel<Media>(a.image) })
}

export default async function Page() {
  const a = await get()
  const members = rels<Member>(a.members)
  return (
    <>
      <div className="wrap about">
        <Photo media={rel<Media>(a.image)} sizes="(min-width: 1260px) 1146px, 100vw" priority className="about__pic" />
        <h1>L’ombreについて</h1>
        <p className="about__lead">{a.lead}</p>
        {(a.sections ?? []).map((s) => <section key={s.id}><h2>{s.heading}</h2><p className="about__lead">{s.body}</p></section>)}
        {members.length > 0 && (
          <section className="members" aria-label="運営メンバー">
            {members.map((m) => (
              <article key={m.id}>
                <Photo media={rel<Media>(m.photo)} sizes="(min-width: 1260px) 530px, (min-width: 800px) 45vw, 100vw" />
                <div><h2>{m.name}</h2>{m.role && <p className="members__role">{m.role}</p>}<p>{m.bio}</p></div>
              </article>
            ))}
          </section>
        )}
      </div>
      <PageEnd />
    </>
  )
}
