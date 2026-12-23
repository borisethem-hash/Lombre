import { missingSettings, SAMPLE_MODE } from '../lib/deploy'

/** サンプル表示中だけ、ログイン画面に必要な設定を案内する */
export const SampleNotice = () => {
  if (!SAMPLE_MODE) return null
  return (
    <div role="status" style={{ marginBottom: 32, padding: 20, border: '1px solid var(--theme-elevation-200)', lineHeight: 1.8 }}>
      <p style={{ margin: 0 }}><strong>現在はサンプル表示中のため、ログインできません。</strong></p>
      <p style={{ margin: '8px 0' }}>Vercel の環境変数に次を設定し、もう一度デプロイしてください。</p>
      <ul style={{ margin: 0, paddingLeft: 20 }}>{missingSettings().map((s) => <li key={s}>{s}</li>)}</ul>
    </div>
  )
}
