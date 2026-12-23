/** 単一プロセス内の簡易レート制限。複数台構成では Turnstile や WAF の併用を推奨 */
const hits = new Map<string, number[]>()
export function rateLimited(key: string, max: number, windowMs: number): boolean {
  const now = Date.now()
  if (hits.size > 5000) for (const [k, v] of hits) if (now - (v.at(-1) ?? 0) > windowMs) hits.delete(k)
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs)
  if (recent.length >= max) return true
  hits.set(key, [...recent, now])
  return false
}
export const clientIp = (h: Headers) => h.get('x-forwarded-for')?.split(',')[0]?.trim() || h.get('x-real-ip') || 'local'
