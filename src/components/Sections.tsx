import type { Feature, Interview, PhotographersEye } from '@/payload-types'
import { getCategories, getSettings, rel, thumbOf, type AnyArticle } from '@/lib/queries'
import { PATHS } from '@/lib/site'
import Link from 'next/link'
import { Photo } from './Photo'
import { SNS_ICONS } from './sns-icons'

/** 改行はタイトルの読みやすい位置で折り返すための指定。検索結果などでは詰めて扱う */
export const Lines = ({ text }: { text: string }) => <>{text.split('\n').map((l, i) => <span key={i} className="ln">{l}</span>)}</>

export function SectionHead({ ja, en, href, linkLabel = '一覧を見る' }: { ja: string; en: string; href?: string; linkLabel?: string }) {
  return (
    <div className="shead">
      <h2><span className="shead__en" lang="en">{en}</span><span className="shead__ja">{ja}</span></h2>
      {href && <Link href={href} className="more">{linkLabel}</Link>}
    </div>
  )
}

export function Card({ type, doc, priority }: AnyArticle & { priority?: boolean }) {
  const name = type === 'features' ? (doc as Feature).companyName : (doc as Interview | PhotographersEye).personName
  const company = type === 'features' ? undefined : (doc as Interview | PhotographersEye).company
  const category = rel(doc.category)
  return (
    <article className="card">
      <Link href={`${PATHS[type]}/${doc.slug}`}>
        <Photo media={thumbOf(doc)} ratio="3 / 2" sizes="(min-width: 1120px) 400px, (min-width: 640px) 50vw, 100vw" priority={priority} className="shade" alt="" />
        <div className="card__body">
          {type === 'interviews' && category && <p className="cat">{category.name}</p>}
          {type === 'photographers-eye' && <p className="cat">Photographer’s Eye</p>}
          {type === 'features' && <p className="cat">特集記事</p>}
          <h3 className="card__title"><Lines text={doc.title} /></h3>
          <p className="who"><b>{name}</b>{company && <span>{company}</span>}</p>
        </div>
      </Link>
    </article>
  )
}

export const CardGrid = ({ items, priorityCount = 0 }: { items: AnyArticle[]; priorityCount?: number }) => (
  <div className="grid3">{items.map((a, i) => <Card key={`${a.type}-${a.doc.id}`} {...a} priority={i < priorityCount} />)}</div>
)

/** 写真とテキストを横に並べる紹介枠（TOP・一覧・記事詳細で共通） */
export function Split({ type, doc }: { type: 'features'; doc: Feature } | { type: 'photographers-eye'; doc: PhotographersEye }) {
  return (
    <article className="split">
      <Link href={`${PATHS[type]}/${doc.slug}`}>
        <Photo media={thumbOf(doc)} ratio="16 / 10" sizes="(min-width: 1120px) 720px, 100vw" className="shade shade--on" alt="" />
        <div className="split__body">
          <p className="who"><b>{type === 'features' ? doc.companyName : doc.personName}</b>{type === 'photographers-eye' && doc.company && <span>{doc.company}</span>}</p>
          <h3 className="split__title"><Lines text={doc.title} /></h3>
          <p className="split__text">{doc.excerpt}</p>
          <span className="more">記事を読む</span>
        </div>
      </Link>
    </article>
  )
}

export async function CategoryTabs({ current }: { current?: string }) {
  const cats = await getCategories()
  return (
    <nav className="tabs" aria-label="カテゴリー">
      <ul>
        <li><Link href="/interview" aria-current={!current ? 'page' : undefined}>すべて</Link></li>
        {cats.map((c) => <li key={c.id}><Link href={`/category/${c.slug}`} aria-current={current === c.slug ? 'page' : undefined}>{c.name}</Link></li>)}
      </ul>
    </nav>
  )
}

export function Pagination({ page, totalPages, path }: { page: number; totalPages: number; path: string }) {
  if (totalPages <= 1) return null
  const href = (n: number) => (n === 1 ? path : `${path}?page=${n}`)
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1).filter((n) => n === 1 || n === totalPages || Math.abs(n - page) <= 1)
  return (
    <nav className="pager" aria-label="ページ送り">
      {page > 1 && <Link href={href(page - 1)} rel="prev">前へ</Link>}
      <ol>
        {pages.map((n, i) => (
          <li key={n} className={i > 0 && n - pages[i - 1] > 1 ? 'gap' : undefined}>
            <Link href={href(n)} aria-current={n === page ? 'page' : undefined} aria-label={`${n}ページ目`}>{n}</Link>
          </li>
        ))}
      </ol>
      {page < totalPages && <Link href={href(page + 1)} rel="next">次へ</Link>}
    </nav>
  )
}

const CTAS = [
  ['/interview-request', '取材依頼について', 'あなたの歩みを、記事に。'],
  ['/shooting-request', '撮影依頼について', '人となりが写る一枚を。'],
  ['/sponsorship', '協賛について', 'L’ombreの活動を支える。'],
] as const
export const CtaBand = () => (
  <section className="cta wrap" aria-label="ご依頼・ご協賛">
    {CTAS.map(([href, label, text]) => (
      <Link key={href} href={href} data-cta={label}><b>{label}</b><span>{text}</span></Link>
    ))}
  </section>
)

export async function SnsLinks() {
  const { sns } = await getSettings()
  if (!sns?.length) return null
  return (
    <section className="sns" aria-label="公式SNS">
      <ul>
        {sns.map((s) => {
          const icon = SNS_ICONS[s.platform]
          return icon && (
            <li key={s.id}><a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`L’ombre公式${icon.label}（新しいタブで開く）`}>
              <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden><path d={icon.path} /></svg>
            </a></li>
          )
        })}
      </ul>
    </section>
  )
}

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav className="crumbs wrap" aria-label="パンくずリスト">
      <ol>
        <li><Link href="/">TOP</Link></li>
        {items.map((i) => <li key={i.label}>{i.href ? <Link href={i.href}>{i.label}</Link> : <span aria-current="page">{i.label}</span>}</li>)}
      </ol>
    </nav>
  )
}

export const JsonLd = ({ data }: { data: object }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
)
