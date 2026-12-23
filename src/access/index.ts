import type { Access, FieldAccess, PayloadRequest, Where } from 'payload'

type Role = 'admin' | 'editor' | 'writer'
export const roleOf = (req: PayloadRequest): Role | undefined =>
  (req.user as { role?: Role } | null)?.role

export const isLoggedIn: Access = ({ req }) => Boolean(req.user)
export const isAdmin: Access = ({ req }) => roleOf(req) === 'admin'
export const isEditorUp: Access = ({ req }) => ['admin', 'editor'].includes(roleOf(req) ?? '')
export const isAdminField: FieldAccess = ({ req }) => roleOf(req) === 'admin'

/**
 * 公開条件：「公開済み」かつ「公開日時を過ぎている」。
 * 未来の公開日時で公開すると、そのまま予約投稿になる（cron 不要）。
 */
export const readPublished: Access = ({ req }) => {
  if (req.user) return true
  const published: Where = {
    and: [
      { _status: { equals: 'published' } },
      { publishedAt: { less_than_equal: new Date().toISOString() } },
    ],
  }
  return published
}

/** 執筆者は自分が作成した未公開の記事だけを編集・削除できる */
export const editArticle: Access = ({ req }) => {
  const role = roleOf(req)
  if (role === 'admin' || role === 'editor') return true
  if (role === 'writer' && req.user) {
    const own: Where = {
      and: [{ createdBy: { equals: req.user.id } }, { _status: { not_equals: 'published' } }],
    }
    return own
  }
  return false
}
