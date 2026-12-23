declare global { interface Window { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void } }
/** GA4 へイベントを送る。測定IDが未設定なら何もしない */
export const track = (event: string, params: Record<string, unknown> = {}) => {
  if (typeof window !== 'undefined') window.gtag?.('event', event, params)
}
