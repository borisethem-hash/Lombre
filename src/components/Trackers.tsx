'use client'
import { track } from '@/lib/track'
import { useEffect } from 'react'

/** 人気記事用の閲覧記録と、GA4 の記事別・カテゴリー別計測 */
export function ViewTracker({ type, id, title, category }: { type: string; id: number; title: string; category?: string }) {
  useEffect(() => {
    track('article_view', { article_type: type, article_title: title.replaceAll('\n', ''), article_category: category ?? '(なし)' })
    const key = `viewed:${type}:${id}`
    try {
      if (sessionStorage.getItem(key)) return
      sessionStorage.setItem(key, '1')
    } catch { /* ストレージが使えない環境では毎回送信する */ }
    fetch('/api/views', { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ type, id }) }).catch(() => {})
  }, [type, id, title, category])
  return null
}

/** data-cta を持つリンク・ボタンのクリックをまとめて計測する */
export function CtaTracker() {
  useEffect(() => {
    const on = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest?.<HTMLElement>('[data-cta]')
      if (el) track('cta_click', { cta_name: el.dataset.cta, page_path: location.pathname })
    }
    document.addEventListener('click', on)
    return () => document.removeEventListener('click', on)
  }, [])
  return null
}

/** フォーム送信を経由した時だけ、お問い合わせ完了を1回計測する */
export function LeadTracker() {
  useEffect(() => {
    const type = sessionStorage.getItem('lead')
    if (!type) return
    sessionStorage.removeItem('lead')
    track('generate_lead', { inquiry_type: type })
  }, [])
  return null
}
