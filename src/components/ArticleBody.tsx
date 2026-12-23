import type { Interview, Media } from '@/payload-types'
import { rel, rels } from '@/lib/queries'
import { RichText } from '@payloadcms/richtext-lexical/react'
import Link from 'next/link'
import { Gallery } from './Gallery'
import { Photo } from './Photo'

function Figure({ media, caption, sizes, className, ratio }: { media?: Media; caption?: string | null; sizes: string; className?: string; ratio?: string }) {
  if (!media) return null
  const text = caption || media.caption
  return (
    <figure className={className}>
      <Photo media={media} sizes={sizes} ratio={(media.width ?? 3) >= (media.height ?? 2) ? ratio : undefined} />
      {(text || media.credit) && <figcaption>{text}{media.credit && <span>Photo: {media.credit}</span>}</figcaption>}
    </figure>
  )
}

/** 本文内の写真（横位置）の縦横比。縦位置の写真は切り取らずに表示する */
const RATIO = { interview: '592 / 378', feature: '884 / 319', eye: undefined }

/** CMSで組み立てたブロックを、登録された順に描画する */
export function ArticleBody({ blocks, layout }: { blocks: Interview['body']; layout: keyof typeof RATIO }) {
  return (
    <div className={`prose prose--${layout}`}>
      {(blocks ?? []).map((b) => {
        switch (b.blockType) {
          case 'heading':
            return b.level === 'h3' ? <h3 key={b.id}>{b.text}</h3> : <h2 key={b.id}>{b.text}</h2>
          case 'text':
            return <RichText key={b.id} className="rich" data={b.content} />
          case 'qa':
            return (
              <div key={b.id} className="qa">
                <p className="qa__q"><span className="sr">質問：</span>{b.question}</p>
                <RichText className="rich" data={b.answer} />
              </div>
            )
          case 'image':
            return <Figure key={b.id} media={rel<Media>(b.image)} caption={b.caption} className={`fig fig--${b.size}`} ratio={b.size === 'normal' ? RATIO[layout] : undefined} sizes={b.size === 'full' ? '100vw' : '(min-width: 1260px) 1177px, 100vw'} />
          case 'gallery':
            return <div key={b.id} className="fig"><Gallery photos={rels<Media>(b.images).map((m) => ({ media: m, caption: m.caption }))} /></div>
          case 'quote':
            return <blockquote key={b.id}><p>{b.text}</p>{b.source && <footer>{b.source}</footer>}</blockquote>
          case 'link':
            return <p key={b.id} className="center">{b.url.startsWith('/')
              ? <Link className="btn" href={b.url}>{b.label}</Link>
              : <a className="btn" href={b.url} target="_blank" rel="noopener noreferrer">{b.label}</a>}</p>
        }
      })}
    </div>
  )
}
