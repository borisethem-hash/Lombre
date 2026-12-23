import { Photo } from '@/components/Photo'
import { PageEnd } from '@/components/Promos'
import { Breadcrumbs, SectionHead } from '@/components/Sections'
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
      <Breadcrumbs items={[{ label: 'L’ombreについて' }]} />
      <div className="wrap about">
        <Photo media={rel<Media>(a.image)} ratio="21 / 9" sizes="(min-width: 1360px) 1280px, 100vw" priority className="shade shade--on about__pic" />
        <div className="about__intro">
          <div><h1 className="h-min">L’ombreについて</h1><p className="about__lead">{a.lead}</p></div>
          {a.statement && <p className="tate tate--lg">{a.statement}</p>}
        </div>
        <div className="about__terms">{(a.sections ?? []).map((s) => <section key={s.id}><h2>{s.heading}</h2><p>{s.body}</p></section>)}</div>
      </div>
      {members.length > 0 && (
        <section className="sec wrap">
          <SectionHead en="Members" ja="運営メンバー" />
          <div className="members">
            {members.map((m) => (
              <article key={m.id}>
                <Photo media={rel<Media>(m.photo)} ratio="3 / 2" sizes="(min-width: 800px) 560px, 100vw" className="shade" />
                <div><p className="members__role">{m.role}</p><h3>{m.name}{m.nameEn && <span lang="en">{m.nameEn}</span>}</h3><p className="members__bio">{m.bio}</p></div>
              </article>
            ))}
          </div>
        </section>
      )}
      <PageEnd />
    </>
  )
}
