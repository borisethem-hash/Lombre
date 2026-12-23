export const SITE_NAME = 'L’ombre'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, '')

/** 記事タイプごとの公開URL */
export const PATHS = {
  interviews: '/interview',
  'photographers-eye': '/photographers-eye',
  features: '/feature',
} as const
export type ArticleSlug = keyof typeof PATHS
export const isArticleSlug = (v: unknown): v is ArticleSlug => typeof v === 'string' && Object.hasOwn(PATHS, v)

export const NAV = [
  { href: '/interview', label: '最新記事' },
  { href: '/feature', label: '特集記事' },
  { href: '/photographers-eye', label: 'Photographer’s Eye' },
  { href: '/about', label: 'L’ombreについて' },
  { href: '/interview-request', label: '取材依頼' },
  { href: '/shooting-request', label: '撮影依頼' },
  { href: '/sponsorship', label: '協賛について' },
] as const

export const INQUIRY_TYPES = [
  { value: 'general', label: '一般的なお問い合わせ' },
  { value: 'interview', label: '取材依頼' },
  { value: 'shooting', label: '撮影依頼' },
  { value: 'feature', label: '特集記事掲載依頼' },
  { value: 'sponsorship', label: '協賛について' },
  { value: 'other', label: 'その他' },
] as const
