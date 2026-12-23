import type { Media } from '@/payload-types'
import Image from 'next/image'

type Props = {
  media?: Media
  /** 例: '3 / 2'。省略時は写真本来の縦横比で表示する */
  ratio?: string
  sizes: string
  priority?: boolean
  className?: string
  /** リンク内の装飾として使う場合など、隣に同じ情報がある時は空にする */
  alt?: string
}

/** 縦横比・トリミング位置（管理画面の焦点設定）・最適化をまとめて扱う写真コンポーネント */
export function Photo({ media, ratio, sizes, priority, className = '', alt }: Props) {
  if (!media?.url) return <div className={`photo photo--empty ${className}`} style={{ aspectRatio: ratio ?? '3 / 2' }} aria-hidden />
  const w = media.width ?? 1200
  const h = media.height ?? 800
  return (
    <div className={`photo ${className}`} style={{ aspectRatio: ratio ?? `${w} / ${h}` }}>
      <Image
        src={media.url} alt={alt ?? media.alt} fill sizes={sizes} quality={priority ? 85 : 75}
        priority={priority}
        style={{ objectPosition: `${media.focalX ?? 50}% ${media.focalY ?? 50}%` }}
      />
    </div>
  )
}
