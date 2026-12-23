import { Breadcrumbs } from '@/components/Sections'
import { pageMeta } from '@/lib/seo'
import { INQUIRY_TYPES } from '@/lib/site'
import { ContactForm } from './ContactForm'

export const generateMetadata = () => pageMeta({ title: 'お問い合わせ', path: '/contact', description: '取材・撮影・特集記事の掲載・協賛のご依頼、その他のお問い合わせはこちらから。' })
export default async function Page({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  const { type } = await searchParams
  const initial = INQUIRY_TYPES.some((t) => t.value === type) ? type! : ''
  return (
    <>
      <Breadcrumbs items={[{ label: 'お問い合わせ' }]} />
      <div className="guide">
        <h1 className="ptitle">お問い合わせ</h1>
        <p className="guide__lead">取材・撮影・特集記事の掲載・協賛のご依頼、その他のご相談を承ります。以下のフォームよりお送りください。</p>
        <ContactForm key={initial} initialType={initial} />
      </div>
    </>
  )
}
