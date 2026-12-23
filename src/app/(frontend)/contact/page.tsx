import { pageMeta } from '@/lib/seo'
import { INQUIRY_TYPES } from '@/lib/site'
import { ContactForm } from './ContactForm'

export const generateMetadata = () => pageMeta({ title: 'お問い合わせ', path: '/contact', description: '取材・撮影・特集記事の掲載・協賛のご依頼、その他のお問い合わせはこちらから。' })
export default async function Page({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  const { type } = await searchParams
  const initial = INQUIRY_TYPES.some((t) => t.value === type) ? type! : ''
  return (
      <div className="guide guide--contact">
        <h1 className="ptitle">お問い合わせ内容</h1>
        <ContactForm key={initial} initialType={initial} />
      </div>
  )
}
