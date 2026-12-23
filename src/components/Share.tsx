'use client'
import { track } from '@/lib/track'
import { useEffect, useState } from 'react'
import { SNS_ICONS } from './sns-icons'

const Icon = ({ name }: { name: string }) => <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden><path d={SNS_ICONS[name].path} /></svg>

/** 記事ごとの共有ボタン（公式SNSアカウントへのリンクとは別の機能） */
export function Share({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState<'ok' | 'ng' | null>(null)
  const [native, setNative] = useState(false)
  useEffect(() => setNative(typeof navigator.share === 'function' && window.matchMedia('(pointer: coarse)').matches), [])
  const u = encodeURIComponent(url)
  const text = title.replaceAll('\n', '')
  const t = encodeURIComponent(`${text}｜L’ombre`)
  const links = [
    ['x', 'X', `https://x.com/intent/post?url=${u}&text=${t}`],
    ['facebook', 'Facebook', `https://www.facebook.com/sharer/sharer.php?u=${u}`],
    ['line', 'LINE', `https://social-plugins.line.me/lineit/share?url=${u}`],
  ] as const
  const log = (method: string) => track('share', { method, item_id: new URL(url).pathname })
  return (
    <div className="share">
      <p id="share-label">この記事を共有する</p>
      <ul aria-labelledby="share-label">
        {links.map(([k, label, href]) => (
          <li key={k}><a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label}で共有（新しいタブで開く）`} onClick={() => log(k)}><Icon name={k} /></a></li>
        ))}
        <li>
          <button type="button" onClick={async () => {
            log('copy')
            try { await navigator.clipboard.writeText(url); setCopied('ok') } catch { setCopied('ng') }
            setTimeout(() => setCopied(null), 2500)
          }}>URLをコピー</button>
        </li>
        {native && <li><button type="button" onClick={() => { log('native'); navigator.share({ url, title: text }).catch(() => {}) }}>その他</button></li>}
      </ul>
      <p role="status" className="share__status">{copied === 'ok' ? 'URLをコピーしました' : copied === 'ng' ? 'コピーできませんでした。アドレスバーのURLをご利用ください' : ''}</p>
    </div>
  )
}
