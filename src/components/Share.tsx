'use client'
import { track } from '@/lib/track'
import { useEffect, useId, useState } from 'react'
import { SNS_ICONS } from './sns-icons'

const COPY = 'M10.6 13.4a1 1 0 0 1 0-1.4l3-3a1 1 0 1 1 1.4 1.4l-3 3a1 1 0 0 1-1.4 0ZM8.5 20.6a5.1 5.1 0 0 1-3.6-8.7l3-3 1.4 1.4-3 3a3.1 3.1 0 0 0 4.4 4.4l3-3 1.4 1.4-3 3a5 5 0 0 1-3.6 1.5Zm7.6-5.5-1.4-1.4 3-3a3.1 3.1 0 0 0-4.4-4.4l-3 3-1.4-1.4 3-3a5.1 5.1 0 0 1 7.2 7.2l-3 3Z'
const NATIVE = 'M12 2.6 17 7.6l-1.4 1.4L13 6.4V16h-2V6.4L8.4 9 7 7.6l5-5ZM5 11h4v2H7v7h10v-7h-2v-2h4v11H5V11Z'
const Icon = ({ d }: { d: string }) => <span><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d={d} /></svg></span>

/** 記事ごとの共有ボタン（公式SNSアカウントへのリンクとは別の機能）。native: 端末の標準共有も表示する */
export function Share({ url, title, native: allowNative = false }: { url: string; title: string; native?: boolean }) {
  const id = useId()
  const [copied, setCopied] = useState<'ok' | 'ng' | null>(null)
  const [native, setNative] = useState(false)
  useEffect(() => setNative(allowNative && typeof navigator.share === 'function' && window.matchMedia('(pointer: coarse)').matches), [allowNative])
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
      <p id={id} className="share__label">SNSで共有する</p>
      <ul aria-labelledby={id}>
        {links.map(([k, label, href]) => (
          <li key={k}><a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label}で共有（新しいタブで開く）`} onClick={() => log(k)}><Icon d={SNS_ICONS[k].path} /></a></li>
        ))}
        <li>
          <button type="button" aria-label="URLをコピー" onClick={async () => {
            log('copy')
            try { await navigator.clipboard.writeText(url); setCopied('ok') } catch { setCopied('ng') }
            setTimeout(() => setCopied(null), 2500)
          }}><Icon d={COPY} /></button>
        </li>
        {native && <li><button type="button" aria-label="その他の方法で共有" onClick={() => { log('native'); navigator.share({ url, title: text }).catch(() => {}) }}><Icon d={NATIVE} /></button></li>}
      </ul>
      <p role="status" className="share__status">{copied === 'ok' ? 'URLをコピーしました' : copied === 'ng' ? 'コピーできませんでした。アドレスバーのURLをご利用ください' : ''}</p>
    </div>
  )
}
