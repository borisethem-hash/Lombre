import 'server-only'
import config from '@payload-config'
import { draftMode } from 'next/headers'
import { getPayload, type Where } from 'payload'
import { cache } from 'react'
import type { Feature, Interview, Media, PhotographersEye } from '@/payload-types'
import { isArticleSlug, type ArticleSlug } from './site'

export type Article = Interview | PhotographersEye | Feature
export type AnyArticle =
  | { type: 'interviews'; doc: Interview }
  | { type: 'photographers-eye'; doc: PhotographersEye }
  | { type: 'features'; doc: Feature }
type DocOf<S extends ArticleSlug> = S extends 'interviews' ? Interview : S extends 'features' ? Feature : PhotographersEye

export const db = cache(() => getPayload({ config }))

/** リレーションが読み込まれている（＝公開中で閲覧可能）場合だけ値を返す */
export const rel = <T extends object>(v: T | number | string | null | undefined): T | undefined =>
  v && typeof v === 'object' ? v : undefined
export const rels = <T extends object>(v: (T | number | string)[] | null | undefined): T[] =>
  (v ?? []).filter((x): x is T => Boolean(x) && typeof x === 'object')

export const thumbOf = (a: Article): Media | undefined => rel<Media>(a.thumbnail) ?? rel<Media>(a.mainImage)

// 一覧の共通設定。overrideAccess: false により、未公開・予約中の記事は関連先も含めて取得されない
const PUBLIC = { overrideAccess: false, depth: 1 } as const

export async function listArticles<S extends ArticleSlug>(slug: S, { page = 1, limit = 12, where }: { page?: number; limit?: number; where?: Where } = {}) {
  const payload = await db()
  const r = await payload.find({ collection: slug, ...PUBLIC, page, limit, where, sort: '-publishedAt' })
  return { docs: r.docs as unknown as DocOf<S>[], totalPages: r.totalPages, totalDocs: r.totalDocs, page: r.page ?? 1 }
}

export const getArticle = cache(async <S extends ArticleSlug>(slug: S, urlSlug: string): Promise<DocOf<S> | null> => {
  const payload = await db()
  const { isEnabled: draft } = await draftMode()
  const r = await payload.find({
    collection: slug, depth: 2, limit: 1, draft, overrideAccess: draft,
    where: { slug: { equals: urlSlug } },
  })
  return (r.docs[0] as unknown as DocOf<S>) ?? null
})

/** 管理画面で選択した順番を保ったまま、公開中の記事だけを返す */
export async function pickArticles<S extends ArticleSlug>(slug: S, picked: (number | { id: number })[] | null | undefined): Promise<DocOf<S>[]> {
  const ids = (picked ?? []).map((p) => (typeof p === 'object' ? p.id : p))
  if (!ids.length) return []
  const { docs } = await listArticles(slug, { limit: ids.length, where: { id: { in: ids } } })
  return ids.flatMap((id) => docs.find((d) => d.id === id) ?? [])
}

export const getSettings = cache(async () => (await db()).findGlobal({ slug: 'site-settings', depth: 1 }))
export const getHome = cache(async () => (await db()).findGlobal({ slug: 'home', depth: 0 }))
export const getCategories = cache(async () =>
  (await (await db()).find({ collection: 'categories', limit: 50, sort: 'order', depth: 0 })).docs)

export const getRecommended = cache(async () => pickArticles('interviews', (await getHome()).recommended))

/** 直近◯日間の閲覧数順。閲覧データが足りない分は新着記事で補う */
export async function getPopular(limit = 3, excludeId?: number): Promise<Interview[]> {
  const payload = await db()
  const { popularDays } = await getSettings()
  const since = new Date(Date.now() - (popularDays ?? 30) * 864e5).toISOString().slice(0, 10)
  const rows = await payload.find({
    collection: 'view-counts', pagination: false, depth: 0,
    where: { and: [{ collectionSlug: { equals: 'interviews' } }, { day: { greater_than_equal: since } }] },
    select: { docId: true, count: true },
  })
  const totals = new Map<number, number>()
  for (const r of rows.docs) totals.set(r.docId, (totals.get(r.docId) ?? 0) + r.count)
  const ranked = [...totals].sort((a, b) => b[1] - a[1]).slice(0, limit * 3).map(([id]) => id).filter((id) => id !== excludeId)
  const popular = (await pickArticles('interviews', ranked)).slice(0, limit)
  if (popular.length >= limit) return popular
  const { docs } = await listArticles('interviews', {
    limit: limit - popular.length,
    where: { id: { not_in: [excludeId ?? 0, ...popular.map((d) => d.id)] } },
  })
  return [...popular, ...docs]
}

type RelatedValue = NonNullable<Article['related']>[number]
/** 手動指定の関連記事のうち、公開中のものを指定順で返す */
export async function getManualRelated(related: Article['related']): Promise<AnyArticle[]> {
  const list = (related ?? []) as RelatedValue[]
  const found = await Promise.all(list.map(async ({ relationTo, value }) => {
    if (!isArticleSlug(relationTo)) return []
    const [doc] = await pickArticles(relationTo, [value as number | { id: number }])
    return doc ? [{ type: relationTo, doc } as AnyArticle] : []
  }))
  return found.flat()
}

/** インタビューの関連記事：手動指定 → 同じタグ → 同じカテゴリーの順 */
export async function getRelated(doc: Interview, excludeIds: number[] = [], limit = 3): Promise<AnyArticle[]> {
  const out = (await getManualRelated(doc.related)).slice(0, limit)
  const idOf = (v: number | { id: number }) => (typeof v === 'object' ? v.id : v)
  const conditions: Where[] = []
  if (doc.tags?.length) conditions.push({ tags: { in: doc.tags.map(idOf) } })
  if (doc.category) conditions.push({ category: { equals: idOf(doc.category) } })
  for (const cond of conditions) {
    if (out.length >= limit) break
    const skip = [doc.id, ...excludeIds, ...out.filter((a) => a.type === 'interviews').map((a) => a.doc.id)]
    const { docs } = await listArticles('interviews', { limit: limit - out.length, where: { and: [cond, { id: { not_in: skip } }] } })
    out.push(...docs.map((d) => ({ type: 'interviews' as const, doc: d })))
  }
  return out
}

export async function getEyeFor(interviewId: number): Promise<PhotographersEye | undefined> {
  const { docs } = await listArticles('photographers-eye', { limit: 1, where: { interview: { equals: interviewId } } })
  return docs[0]
}

export async function search(q: string): Promise<AnyArticle[]> {
  const words = q.normalize('NFKC').trim().split(/\s+/).filter(Boolean).slice(0, 5)
  if (!words.length) return []
  const build = (fields: string[]): Where => ({
    and: words.map((w) => ({ or: fields.map((f) => ({ [f]: { like: w } })) })),
  })
  const common = ['title', 'excerpt', 'category.name', 'category.nameJa', 'tags.name']
  const [a, b, c] = await Promise.all([
    listArticles('interviews', { limit: 30, where: build([...common, 'personName', 'company', 'jobTitle']) }),
    listArticles('photographers-eye', { limit: 30, where: build([...common, 'personName', 'company']) }),
    listArticles('features', { limit: 30, where: build([...common, 'companyName']) }),
  ])
  const all: AnyArticle[] = [
    ...a.docs.map((doc) => ({ type: 'interviews' as const, doc })),
    ...b.docs.map((doc) => ({ type: 'photographers-eye' as const, doc })),
    ...c.docs.map((doc) => ({ type: 'features' as const, doc })),
  ]
  return all.sort((x, y) => (y.doc.publishedAt ?? '').localeCompare(x.doc.publishedAt ?? ''))
}
