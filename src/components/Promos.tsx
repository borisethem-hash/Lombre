import type { Feature, PhotographersEye } from '@/payload-types'
import { getHome, listArticles, pickArticles } from '@/lib/queries'
import { CtaBand, SectionHead, SnsLinks, Split } from './Sections'

/** 特集記事・Photographer’s Eye の紹介枠。TOPページ設定の掲載枠と表示/非表示に従う */
export async function Promos() {
  const home = await getHome()
  const [features, eyes]: [Feature[], PhotographersEye[]] = await Promise.all([
    home.showFeature ? pickArticles('features', home.features) : [],
    home.showEye ? pickArticles('photographers-eye', home.eyes) : [],
  ])
  if (home.showFeature && !features.length) features.push(...(await listArticles('features', { limit: 1 })).docs)
  if (home.showEye && !eyes.length) eyes.push(...(await listArticles('photographers-eye', { limit: 1 })).docs)
  return (
    <>
      {features.length > 0 && (
        <section className="sec wrap">
          <SectionHead en="Feature" ja="特集記事" href="/feature" />
          {features.map((d) => <Split key={d.id} type="features" doc={d} />)}
        </section>
      )}
      {eyes.length > 0 && (
        <section className="sec wrap">
          <SectionHead en="Photographer’s Eye" ja="カメラマンの視点" href="/photographers-eye" />
          {eyes.map((d) => <Split key={d.id} type="photographers-eye" doc={d} />)}
        </section>
      )}
    </>
  )
}
export const PageEnd = () => <><CtaBand /><SnsLinks /></>
