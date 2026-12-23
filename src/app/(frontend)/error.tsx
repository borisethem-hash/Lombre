'use client'
export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="message">
      <h1>ページを表示できませんでした</h1>
      <p>一時的な問題が発生しています。少し時間をおいて、もう一度お試しください。</p>
      <p className="message__links"><button type="button" className="btn btn--solid" onClick={reset}>もう一度読み込む</button></p>
    </div>
  )
}
