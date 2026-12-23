import Link from 'next/link'

export const metadata = { title: 'ページが見つかりません' }
export default function NotFound() {
  return (
    <div className="message">
      <h1>ページが見つかりません</h1>
      <p>お探しのページは、移動または公開終了した可能性があります。</p>
      <p className="message__links"><Link href="/" className="btn btn--solid">TOPへ戻る</Link><Link href="/interview" className="btn">最新記事を見る</Link></p>
    </div>
  )
}
