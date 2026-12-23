'use server'

import { db } from '@/lib/queries'
import { clientIp, rateLimited } from '@/lib/rate-limit'
import { INQUIRY_TYPES } from '@/lib/site'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'

export type ContactField = 'type' | 'name' | 'organization' | 'email' | 'phone' | 'message' | 'consent'
export type ContactState = { errors?: Partial<Record<ContactField, string>>; message?: string; values?: Partial<Record<ContactField, string>> }

const LIMITS = { type: 30, name: 80, organization: 120, email: 254, phone: 30, message: 5000 } as const

export async function sendInquiry(_prev: ContactState, form: FormData): Promise<ContactState> {
  const get = (k: string) => String(form.get(k) ?? '').trim()
  const v = {
    type: get('type'), name: get('name').replace(/[\r\n]+/g, ' '), organization: get('organization').replace(/[\r\n]+/g, ' '),
    email: get('email'), phone: get('phone'), message: get('message'),
  }
  const consent = get('consent')
  const errors: ContactState['errors'] = {}
  const typeLabel = INQUIRY_TYPES.find((t) => t.value === v.type)?.label
  if (!typeLabel) errors.type = 'お問い合わせ種別を選択してください'
  if (!v.name) errors.name = 'お名前を入力してください'
  if (!v.email) errors.email = 'メールアドレスを入力してください'
  else if (!/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$/.test(v.email)) errors.email = 'メールアドレスの形式をご確認ください（例：name@example.com）'
  if (v.phone && !/^[0-9０-９+＋\-ー－() （）]{8,}$/.test(v.phone)) errors.phone = '電話番号の形式をご確認ください'
  if (!v.message) errors.message = 'ご相談内容を入力してください'
  if (consent !== 'on') errors.consent = '個人情報保護方針への同意が必要です'
  for (const [k, max] of Object.entries(LIMITS) as [keyof typeof LIMITS, number][]) {
    if (v[k].length > max) errors[k] = `${max}文字以内で入力してください`
  }
  const values = { ...v, consent }
  if (Object.keys(errors).length) return { errors, values, message: '入力内容をご確認ください。' }

  // スパム対策：人には見えない入力欄への記入、表示から2秒未満の送信は、受け付けたふりをして破棄する
  const openedAt = Number(get('openedAt'))
  if (get('website') || (openedAt && Date.now() - openedAt < 2000)) redirect('/contact/thanks')
  if (rateLimited(`contact:${clientIp(await headers())}`, 5, 10 * 60_000)) {
    return { values, message: '短時間に複数回送信されました。10分ほど時間をおいて、もう一度お試しください。' }
  }

  const payload = await db()
  try {
    const s = await payload.findGlobal({ slug: 'contact-settings' })
    const content = [
      `お問い合わせ種別：${typeLabel}`, `お名前：${v.name}`, ...(v.organization ? [`企業名・団体名：${v.organization}`] : []),
      `メールアドレス：${v.email}`, ...(v.phone ? [`電話番号：${v.phone}`] : []), '', 'ご相談内容：', v.message,
    ].join('\n')
    const to = s.notifyTo || process.env.CONTACT_TO
    const mailReady = Boolean(process.env.SMTP_HOST && to)
    if (!mailReady && process.env.NODE_ENV === 'production') throw new Error('SMTP_HOST または通知先メールアドレスが未設定です')

    if (s.store) await payload.create({ collection: 'inquiries', data: { ...v, type: typeLabel! } })
    await payload.sendEmail({ to: to || 'dev@example.com', replyTo: v.email, subject: `【L’ombre】${typeLabel}：${v.name} 様`, text: content })
    // 通知が届いていれば受付は成立しているため、自動返信だけの失敗は記録に留める
    await payload
      .sendEmail({ to: v.email, subject: s.replySubject, text: s.replyBody.replaceAll('{name}', () => v.name).replaceAll('{content}', () => content) })
      .catch((err: unknown) => payload.logger.error({ err, msg: '自動返信メールの送信に失敗しました' }))
  } catch (err) {
    payload.logger.error({ err, msg: 'お問い合わせの送信に失敗しました' })
    return { values, message: '送信できませんでした。入力内容は残っていますので、時間をおいてもう一度お試しください。' }
  }
  redirect('/contact/thanks')
}
