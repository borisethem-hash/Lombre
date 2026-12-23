import type { Interview } from '@/payload-types'

type Node = { text?: unknown; children?: unknown }
const plain = (n: unknown): string => {
  const { text, children } = (n ?? {}) as Node
  return typeof text === 'string' ? text : Array.isArray(children) ? children.map(plain).join('') : ''
}

/** 記事本文の最初の質問・回答を、TOPページの抜粋用に文字だけで取り出す（長い回答は表示側で省略） */
export const qaExcerpt = (body: Interview['body'], max = 4) =>
  (body ?? []).flatMap((b) => (b.blockType === 'qa' ? [{ q: b.question, a: plain(b.answer?.root).slice(0, 160) }] : [])).slice(0, max)
