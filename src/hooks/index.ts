import { revalidatePath } from 'next/cache'
import {
  APIError,
  type CollectionAfterChangeHook,
  type CollectionAfterDeleteHook,
  type CollectionBeforeChangeHook,
  type GlobalAfterChangeHook,
} from 'payload'
import { roleOf } from '../access'

/** 記事・設定の更新を公開サイトへ即時反映する（シード等 Next.js 外の実行時は何もしない） */
const refresh = () => {
  try {
    revalidatePath('/', 'layout')
  } catch {
    /* Next.js のリクエスト外。ISR の再検証（60秒）で反映される */
  }
}

export const refreshAfterChange: CollectionAfterChangeHook = ({ doc, previousDoc }) => {
  // 下書き同士の保存では公開サイトは変わらない
  if ('_status' in doc && doc._status !== 'published' && previousDoc?._status !== 'published') return doc
  refresh()
  return doc
}
export const refreshAfterDelete: CollectionAfterDeleteHook = ({ doc }) => {
  refresh()
  return doc
}
export const refreshGlobal: GlobalAfterChangeHook = ({ doc }) => {
  refresh()
  return doc
}

/** 公開権限の検査と、作成者・公開日時の自動入力 */
export const guardPublish: CollectionBeforeChangeHook = ({ data, req, operation }) => {
  if (roleOf(req) === 'writer' && data._status === 'published') {
    throw new APIError('執筆者は記事を公開できません。下書き保存のうえ、編集者に公開を依頼してください。', 403, null, true)
  }
  if (operation === 'create' && req.user) data.createdBy = req.user.id
  if (data._status === 'published' && !data.publishedAt) data.publishedAt = new Date().toISOString()
  return data
}
