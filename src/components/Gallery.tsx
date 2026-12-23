'use client'
import type { Media } from '@/payload-types'
import Image from 'next/image'
import { useRef, useState } from 'react'

export type GalleryPhoto = { media: Media; caption?: string | null }

/** 縦横比を保ったまま行を揃えて並べ、タップで拡大表示するギャラリー */
export function Gallery({ photos }: { photos: GalleryPhoto[] }) {
  const ref = useRef<HTMLDialogElement>(null)
  const [i, setI] = useState(0)
  const list = photos.filter((p) => p.media?.url)
  if (!list.length) return null
  const move = (d: number) => setI((n) => (n + d + list.length) % list.length)
  const cur = list[i]
  return (
    <>
      <ul className="gallery">
        {list.map(({ media, caption }, n) => {
          const r = (media.width ?? 3) / (media.height ?? 2)
          return (
            <li key={`${media.id}-${n}`} style={{ '--r': r } as React.CSSProperties}>
              <button type="button" aria-label={`${media.alt}を拡大する`} onClick={() => { setI(n); ref.current?.showModal() }}>
                <span className="photo shade" style={{ aspectRatio: r }}>
                  <Image src={media.url!} alt={media.alt} fill sizes="(min-width: 1120px) 520px, (min-width: 640px) 50vw, 100vw" />
                </span>
              </button>
              {caption && <p className="gallery__cap">{caption}</p>}
            </li>
          )
        })}
      </ul>
      <dialog
        ref={ref} className="lightbox" aria-label="写真の拡大表示"
        onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') move(1); if (e.key === 'ArrowLeft') move(-1) }}
      >
        <div className="lightbox__img">
          <Image key={cur.media.id} src={cur.media.url!} alt={cur.media.alt} fill sizes="100vw" quality={85} />
        </div>
        <div className="lightbox__bar">
          <p aria-live="polite">{i + 1} / {list.length}{cur.caption && <span>{cur.caption}</span>}</p>
          {list.length > 1 && <><button type="button" onClick={() => move(-1)}>前へ</button><button type="button" onClick={() => move(1)}>次へ</button></>}
          <button type="button" onClick={() => ref.current?.close()}>閉じる</button>
        </div>
      </dialog>
    </>
  )
}
