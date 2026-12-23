import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { JsonLd } from '@/components/Sections'
import { CtaTracker } from '@/components/Trackers'
import { getSettings, rel } from '@/lib/queries'
import { SITE_NAME, SITE_URL } from '@/lib/site'
import type { Media } from '@/payload-types'
import type { Metadata, Viewport } from 'next'
import { Gelasio, Noto_Sans_JP, Noto_Serif_JP } from 'next/font/google'
import { draftMode } from 'next/headers'
import Script from 'next/script'
import './globals.css'

const sans = Noto_Sans_JP({ weight: ['400', '700'], preload: false, variable: '--f-sans', display: 'swap' })
const serif = Noto_Serif_JP({ weight: ['500', '600'], preload: false, variable: '--f-serif', display: 'swap' })
const latin = Gelasio({ subsets: ['latin'], style: ['normal', 'italic'], variable: '--f-latin', display: 'swap' })

export const revalidate = 60
export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#ffffff' }

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings()
  const og = rel<Media>(s.ogImage)
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: `${SITE_NAME}｜人の輪郭を、光と影で。`, template: `%s｜${SITE_NAME}` },
    description: s.description,
    icons: { icon: { url: '/icon.svg', type: 'image/svg+xml' }, apple: '/apple-icon.png' },
    openGraph: { siteName: SITE_NAME, locale: 'ja_JP', type: 'website', images: [og?.sizes?.og?.url ?? '/og-default.png'] },
    verification: s.searchConsole ? { google: s.searchConsole } : undefined,
    formatDetection: { telephone: false },
  }
}

export default async function Layout({ children }: { children: React.ReactNode }) {
  const [{ isEnabled }, s] = await Promise.all([draftMode(), getSettings()])
  return (
    <html lang="ja" className={`${sans.variable} ${serif.variable} ${latin.variable}`}>
      <body>
        <a href="#main" className="skip">本文へ移動</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        {isEnabled && (
          <form action="/preview/exit" method="post" className="previewbar">
            <p>プレビュー表示中（未公開の内容を含みます）</p><button>終了する</button>
          </form>
        )}
        <CtaTracker />
        <JsonLd data={{
          '@context': 'https://schema.org',
          '@graph': [
            { '@type': 'WebSite', name: SITE_NAME, alternateName: 'ロンブル', url: SITE_URL, inLanguage: 'ja' },
            { '@type': 'Organization', name: SITE_NAME, url: SITE_URL, logo: `${SITE_URL}/logo.png`, sameAs: s.sns?.map((x) => x.url) },
          ],
        }} />
        {s.gaId && process.env.NODE_ENV === 'production' && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${s.gaId}`} strategy="afterInteractive" />
            <Script id="ga4" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());gtag('config','${s.gaId}');`}</Script>
          </>
        )}
      </body>
    </html>
  )
}
