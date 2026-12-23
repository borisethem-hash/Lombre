import { db } from '@/lib/queries'
import { isArticleSlug, PATHS } from '@/lib/site'
import { draftMode, headers } from 'next/headers'
import { redirect } from 'next/navigation'

/** 管理画面の「プレビュー」。ログイン中のアカウントだけが下書きを閲覧できる */
export async function GET(req: Request) {
  const q = new URL(req.url).searchParams
  const collection = q.get('collection')
  const id = Number(q.get('id'))
  if (!isArticleSlug(collection) || !Number.isInteger(id)) return new Response('不正なリクエストです', { status: 400 })

  const payload = await db()
  const { user } = await payload.auth({ headers: await headers() })
  if (!user) return new Response('プレビューするには管理画面にログインしてください', { status: 401 })

  const doc = await payload.findByID({ collection, id, draft: true, depth: 0, disableErrors: true })
  if (!doc?.slug) return new Response('URLスラッグを入力し、下書き保存してからプレビューしてください', { status: 404 })
  ;(await draftMode()).enable()
  redirect(`${PATHS[collection]}/${doc.slug}`)
}
