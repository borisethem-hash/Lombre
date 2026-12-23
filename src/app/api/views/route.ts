import { db } from '@/lib/queries'
import { todayJst } from '@/lib/format'
import { clientIp, rateLimited } from '@/lib/rate-limit'
import { isArticleSlug } from '@/lib/site'
import { sql } from '@payloadcms/db-sqlite'

const ok = () => new Response(null, { status: 204 })

/** 記事の閲覧を1件記録する。ブラウザ側で同じ記事はセッション中1回だけ送信される */
export async function POST(req: Request) {
  if (req.headers.get('sec-fetch-site') === 'cross-site') return new Response(null, { status: 403 })
  if (/bot|crawl|spider|preview|lighthouse/i.test(req.headers.get('user-agent') ?? '')) return ok()
  if (rateLimited(`view:${clientIp(req.headers)}`, 60, 60_000)) return ok()

  const body = (await req.json().catch(() => null)) as { type?: unknown; id?: unknown } | null
  if (!body || !isArticleSlug(body.type) || !Number.isInteger(body.id)) return new Response(null, { status: 400 })
  const type = body.type
  const id = body.id as number

  const payload = await db()
  // 公開中の記事だけを数える
  const { docs } = await payload.find({ collection: type, where: { id: { equals: id } }, limit: 1, depth: 0, overrideAccess: false })
  const doc = docs[0]
  if (!doc) return ok()
  const day = todayJst()
  // 同時アクセスでも取りこぼさないよう、DB側で加算する
  await payload.db.drizzle.run(sql`
    INSERT INTO view_counts (key, day, collection_slug, doc_id, article_title, count)
    VALUES (${`${type}:${id}:${day}`}, ${day}, ${type}, ${id}, ${doc.title}, 1)
    ON CONFLICT (key) DO UPDATE SET count = count + 1, article_title = excluded.article_title`)
  return ok()
}
