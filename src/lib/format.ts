const fmt = new Intl.DateTimeFormat('ja-JP', { timeZone: 'Asia/Tokyo', year: 'numeric', month: '2-digit', day: '2-digit' })
/** 2026.12.24 形式（日本時間） */
export const formatDate = (iso?: string | null) => (iso ? fmt.format(new Date(iso)).replaceAll('/', '.') : '')
/** 日本時間での YYYY-MM-DD */
export const todayJst = () => new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 10)
export const pageParam = (v: string | string[] | undefined) => {
  const n = Number(Array.isArray(v) ? v[0] : v ?? 1)
  return Number.isInteger(n) && n > 0 && n < 10000 ? n : 1
}
