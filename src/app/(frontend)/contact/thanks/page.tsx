import { SnsLinks } from '@/components/Sections'
import { LeadTracker } from '@/components/Trackers'
import { pageMeta } from '@/lib/seo'
import Link from 'next/link'

export const generateMetadata = () => pageMeta({ title: '送信が完了しました', path: '/contact/thanks', noindex: true })
export default function Page() {
  return (
    <>
      <div className="message">
        <h1>お問い合わせを受け付けました</h1>
        <p>ご入力いただいたメールアドレス宛に、確認メールをお送りしました。内容を確認のうえ、担当者よりご連絡いたします。</p>
        <p>確認メールが届かない場合は、迷惑メールフォルダーをご確認ください。</p>
        <p className="message__links"><Link href="/" className="btn btn--solid">TOPへ戻る</Link></p>
      </div>
      <SnsLinks />
      <LeadTracker />
    </>
  )
}
