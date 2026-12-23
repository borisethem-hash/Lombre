import type { Feature, Interview, PhotographersEye, Tag } from '@/payload-types'
import { formatDate } from '@/lib/format'
import { getCategories, getSettings, thumbOf, type AnyArticle } from '@/lib/queries'
import { PATHS } from '@/lib/site'
import Link from 'next/link'
import { Photo } from './Photo'
import { SNS_ICONS } from './sns-icons'

/** 改行はタイトルの読みやすい位置で折り返すための指定。検索結果などでは詰めて扱う */
export const Lines = ({ text }: { text: string }) => <>{text.split('\n').map((l, i) => <span key={i} className="ln">{l}</span>)}</>

export const SectionHead = ({ children, center }: { children: React.ReactNode; center?: boolean }) => (
  <h2 className={center ? 'shead shead--center' : 'shead'}>{children}</h2>
)

export function Card({ type, doc, priority }: AnyArticle & { priority?: boolean }) {
  const name = type === 'features' ? (doc as Feature).companyName : (doc as Interview | PhotographersEye).personName
  const company = type === 'features' ? undefined : (doc as Interview | PhotographersEye).company
  return (
    <article className="card">
      <Link href={`${PATHS[type]}/${doc.slug}`}>
        <Photo media={thumbOf(doc)} sizes="(min-width: 1260px) 364px, (min-width: 640px) 33vw, 100vw" priority={priority} alt="" />
        <Who company={company} name={name} />
        <h3 className="card__title"><Lines text={doc.title} /></h3>
      </Link>
    </article>
  )
}

/** 企業名・名前 */
export const Who = ({ company, name }: { company?: string | null; name: string }) => (
  <p className="who">{company && <span>{company}</span>}<b>{name}</b></p>
)

export const CardGrid = ({ items, priorityCount = 0 }: { items: AnyArticle[]; priorityCount?: number }) => (
  <div className="grid3">{items.map((a, i) => <Card key={`${a.type}-${a.doc.id}`} {...a} priority={i < priorityCount} />)}</div>
)

/** 写真とテキストを横に並べる紹介枠（TOP・一覧・記事詳細で共通） */
export function Split({ type, doc }: { type: 'features'; doc: Feature } | { type: 'photographers-eye'; doc: PhotographersEye }) {
  return (
    <article className="split">
      <Link href={`${PATHS[type]}/${doc.slug}`}>
        <Photo media={thumbOf(doc)} sizes="(min-width: 1260px) 762px, (min-width: 800px) 60vw, 100vw" alt="" />
        <div>
          {type === 'features' ? <Who name={doc.companyName} /> : <Who company={doc.company} name={doc.personName} />}
          <h3 className="split__title"><Lines text={doc.title} /></h3>
          <p className="split__text">{doc.excerpt}</p>
        </div>
      </Link>
    </article>
  )
}

/** 一覧の上に置くカテゴリー選択。JavaScript が動かない環境でも開閉・遷移できる */
export async function CategorySelect({ current }: { current?: string }) {
  const cats = await getCategories()
  const selected = cats.find((c) => c.slug === current)
  return (
    <details className="catsel" key={current ?? 'all'}>
      <summary>{selected ? selected.name : 'カテゴリー'}</summary>
      <nav aria-label="カテゴリー">
        <ul>
          <li><Link href="/interview" aria-current={!current ? 'page' : undefined}>すべて</Link></li>
          {cats.map((c) => <li key={c.id}><Link href={`/category/${c.slug}`} aria-current={current === c.slug ? 'page' : undefined}>{c.name}</Link></li>)}
        </ul>
      </nav>
    </details>
  )
}

export function Pagination({ page, totalPages, path }: { page: number; totalPages: number; path: string }) {
  if (totalPages <= 1) return null
  const href = (n: number) => (n === 1 ? path : `${path}?page=${n}`)
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1).filter((n) => n === 1 || n === totalPages || Math.abs(n - page) <= 1)
  return (
    <nav className="pager" aria-label="ページ送り">
      {page > 1
        ? <Link href={href(page - 1)} rel="prev" className="pager__side" aria-label="前のページ">← <span>Previous</span></Link>
        : <span className="pager__side" aria-hidden>← <span>Previous</span></span>}
      <ol>
        {pages.map((n, i) => (
          <li key={n} className={i > 0 && n - pages[i - 1] > 1 ? 'gap' : undefined}>
            <Link href={href(n)} aria-current={n === page ? 'page' : undefined} aria-label={`${n}ページ目`}>{n}</Link>
          </li>
        ))}
      </ol>
      {page < totalPages
        ? <Link href={href(page + 1)} rel="next" className="pager__side" aria-label="次のページ"><span>Next</span> →</Link>
        : <span className="pager__side" aria-hidden><span>Next</span> →</span>}
    </nav>
  )
}

const CTAS = [['/interview-request', '取材依頼について'], ['/shooting-request', '撮影依頼について'], ['/sponsorship', '協賛について']] as const
export const CtaBand = () => (
  <section className="cta wrap" aria-label="ご依頼・ご協賛">
    {CTAS.map(([href, label]) => <Link key={href} href={href} data-cta={label}>{label}</Link>)}
  </section>
)

export async function SnsLinks() {
  const { sns } = await getSettings()
  if (!sns?.length) return null
  return (
    <section className="wrap" aria-label="公式SNS">
      <ul className="sns">
        {sns.map((s) => {
          const icon = SNS_ICONS[s.platform]
          return icon && (
            <li key={s.id}><a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`L’ombre公式${icon.label}（新しいタブで開く）`}>
              <span><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d={icon.path} /></svg></span>
            </a></li>
          )
        })}
      </ul>
    </section>
  )
}

export const JsonLd = ({ data }: { data: object }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
)

/** 記事の最後に置く、公開日・執筆者・撮影者・タグ */
export function Credits({ publishedAt, writer, photographer, credit, tags = [] }: { publishedAt?: string | null; writer?: string; photographer?: string; credit?: string | null; tags?: Tag[] }) {
  return (
    <p className="credits">
      <time dateTime={publishedAt ?? undefined}>{formatDate(publishedAt)}</time>
      {writer && <span>文：{writer}</span>}{photographer && <span>写真：{photographer}</span>}{credit && <span>{credit}</span>}
      {tags.map((t) => <span key={t.id}>#{t.name}</span>)}
    </p>
  )
}
